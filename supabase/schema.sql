-- Run this file in Supabase SQL Editor before using the teacher dashboard.
create extension if not exists pgcrypto;
create table if not exists public.profiles (id uuid primary key references auth.users(id) on delete cascade, full_name text not null default '', school_name text not null default '', role text not null default 'teacher' check (role in ('teacher','admin')), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
alter table public.profiles add column if not exists role text not null default 'teacher';
create table if not exists public.classes (id uuid primary key default gen_random_uuid(), teacher_id uuid not null references auth.users(id) on delete cascade, name text not null check(char_length(name) between 1 and 160), grade_band text not null default 'Grades 7–12', created_at timestamptz not null default now());
create table if not exists public.assignments (id uuid primary key default gen_random_uuid(), teacher_id uuid not null references auth.users(id) on delete cascade, class_id uuid not null references public.classes(id) on delete cascade, title text not null check(char_length(title) between 1 and 160), due_date date, status text not null default 'assigned' check(status in ('assigned','in_progress','completed','archived')), created_at timestamptz not null default now());
create table if not exists public.student_activity (id uuid primary key default gen_random_uuid(), teacher_id uuid not null references auth.users(id) on delete cascade, class_id uuid not null references public.classes(id) on delete cascade, assignment_id uuid references public.assignments(id) on delete set null, student_label text not null check(char_length(student_label) between 1 and 60), activity_type text not null default 'practice' check(char_length(activity_type) between 1 and 50), note text not null default '' check(char_length(note) <= 300), created_at timestamptz not null default now());
create index if not exists classes_teacher_id_idx on public.classes(teacher_id);
create index if not exists assignments_teacher_id_idx on public.assignments(teacher_id);
create index if not exists assignments_class_id_idx on public.assignments(class_id);
create index if not exists activity_teacher_id_idx on public.student_activity(teacher_id);
create index if not exists activity_class_id_idx on public.student_activity(class_id);
alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.assignments enable row level security;
alter table public.student_activity enable row level security;
drop policy if exists "Teachers can view their profile" on public.profiles;
create policy "Teachers can view their profile" on public.profiles for select to authenticated using(id=(select auth.uid()));
drop policy if exists "Teachers can create their profile" on public.profiles;
create policy "Teachers can create their profile" on public.profiles for insert to authenticated with check(id=(select auth.uid()));
drop policy if exists "Teachers can update their profile" on public.profiles;
create policy "Teachers can update their profile" on public.profiles for update to authenticated using(id=(select auth.uid())) with check(id=(select auth.uid()));
drop policy if exists "Teachers manage own classes" on public.classes;
create policy "Teachers manage own classes" on public.classes for all to authenticated using(teacher_id=(select auth.uid())) with check(teacher_id=(select auth.uid()));
drop policy if exists "Teachers manage own assignments" on public.assignments;
create policy "Teachers manage own assignments" on public.assignments for all to authenticated using(teacher_id=(select auth.uid()) and exists(select 1 from public.classes c where c.id=class_id and c.teacher_id=(select auth.uid()))) with check(teacher_id=(select auth.uid()) and exists(select 1 from public.classes c where c.id=class_id and c.teacher_id=(select auth.uid())));
drop policy if exists "Teachers manage own activity" on public.student_activity;
create policy "Teachers manage own activity" on public.student_activity for all to authenticated using(teacher_id=(select auth.uid()) and exists(select 1 from public.classes c where c.id=class_id and c.teacher_id=(select auth.uid()))) with check(teacher_id=(select auth.uid()) and exists(select 1 from public.classes c where c.id=class_id and c.teacher_id=(select auth.uid())) and (assignment_id is null or exists(select 1 from public.assignments a where a.id=assignment_id and a.class_id=class_id and a.teacher_id=(select auth.uid()))));
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path=''
as $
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
$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Ensure users created before the trigger have profile rows too.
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
