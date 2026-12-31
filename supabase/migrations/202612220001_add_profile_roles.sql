-- Safe, additive account-role and auto-profile migration.
-- Keeps existing tables and Row Level Security policies in place.
alter table public.profiles
  add column if not exists role text not null default 'teacher';

do $$
begin
  alter table public.profiles
    add constraint profiles_role_check check (role in ('teacher', 'admin'));
exception
  when duplicate_object then null;
end
$$;

-- Create a profile whenever Supabase Auth creates a user (email or Google OAuth).
-- Prefer common provider metadata keys, then fall back to the email local record.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path=''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data ->> 'full_name', ''),
      nullif(new.raw_user_meta_data ->> 'name', ''),
      nullif(new.email, ''),
      ''
    )
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Backfill profile rows for accounts that existed before this trigger was installed.
insert into public.profiles (id, full_name)
select
  u.id,
  coalesce(
    nullif(u.raw_user_meta_data ->> 'full_name', ''),
    nullif(u.raw_user_meta_data ->> 'name', ''),
    nullif(u.email, ''),
    ''
  )
from auth.users as u
on conflict (id) do nothing;

-- Prevent a signed-in browser user from assigning themselves a privileged role.
-- A trusted administrator/database operator can deliberately promote an account.
create or replace function public.guard_profile_role()
returns trigger
language plpgsql
security definer
set search_path=''
as $$
begin
  if auth.uid() is not null then
    if tg_op = 'INSERT' then
      new.role := 'teacher';
    elsif new.role is distinct from old.role then
      raise exception 'Profile roles are managed by a trusted administrator.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_guard_role on public.profiles;
create trigger profiles_guard_role
before insert or update on public.profiles
for each row execute function public.guard_profile_role();

-- Row Level Security remains enabled; this migration does not disable it.
alter table public.profiles enable row level security;
