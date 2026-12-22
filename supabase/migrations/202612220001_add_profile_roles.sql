-- Add account roles without dropping or recreating existing tables or policies.
-- Run once in Supabase SQL Editor against an existing Next Step Learning database.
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

-- Prevent signed-in browser users from assigning themselves a privileged role.
-- Trusted database/service-role administrators can manage role assignments.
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
