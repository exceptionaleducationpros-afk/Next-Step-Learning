-- Next Step Learning: teacher account profiles
-- Supabase Auth stores credentials in auth.users. Never store passwords in public tables.
-- Apply this migration to the Supabase project before enabling teacher registration.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 120),
  school_name text not null default '' check (char_length(school_name) <= 160),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Teachers can view their profile" on public.profiles;
create policy "Teachers can view their profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));

drop policy if exists "Teachers can create their profile" on public.profiles;
create policy "Teachers can create their profile"
  on public.profiles for insert to authenticated
  with check (id = (select auth.uid()));

drop policy if exists "Teachers can update their profile" on public.profiles;
create policy "Teachers can update their profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create or replace function public.handle_new_teacher_account()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_teacher_account();

grant select, insert, update on public.profiles to authenticated;
