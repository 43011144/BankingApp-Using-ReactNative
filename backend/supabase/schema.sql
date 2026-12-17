-- Passwords belong to Supabase Auth (auth.users), never this profile table.
-- Run this once in the Supabase SQL Editor.

create table if not exists public.customer_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.customer_profiles enable row level security;

revoke all on public.customer_profiles from anon, authenticated;
grant select on public.customer_profiles to authenticated;

drop policy if exists "Customers can read their own profile"
  on public.customer_profiles;
create policy "Customers can read their own profile"
  on public.customer_profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

create or replace function public.sync_customer_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.customer_profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do update
    set email = excluded.email,
        updated_at = now();

  return new;
end;
$$;

revoke all on function public.sync_customer_profile() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.sync_customer_profile();

drop trigger if exists on_auth_user_email_updated on auth.users;
create trigger on_auth_user_email_updated
  after update of email on auth.users
  for each row
  when (new.email is distinct from old.email)
  execute function public.sync_customer_profile();

-- Backfill profiles if this schema is applied after accounts already exist.
insert into public.customer_profiles (id, email)
select id, email
from auth.users
where email is not null
on conflict (id) do update
  set email = excluded.email,
      updated_at = now();
