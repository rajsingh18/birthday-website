-- ============================================================================
-- Supabase Schema for Private 17th Birthday Wishes & Admin Dashboard
-- Run this entire script in your Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Create the birthday_wishes table (timestamps stored in UTC)
create table if not exists public.birthday_wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 50),
  message text not null check (char_length(trim(message)) between 1 and 500),
  created_at timestamptz not null default now(),
  heart_count integer not null default 1 check (heart_count >= 0)
);

-- 2. Enable Row Level Security (RLS)
alter table public.birthday_wishes enable row level security;

-- 3. Remove any overly permissive default policies
drop policy if exists "Admin only select" on public.birthday_wishes;
drop policy if exists "Public insert" on public.birthday_wishes;

-- Only authenticated admin users can read wishes
create policy "Admin only select"
  on public.birthday_wishes
  for select
  to authenticated
  using (true);

-- 4. Secure RPC for public wish submission (returns only the new wish UUID)
create or replace function public.submit_birthday_wish(
  p_name text,
  p_message text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text := trim(p_name);
  v_message text := trim(p_message);
  v_id uuid;
begin
  if char_length(v_name) < 1 or char_length(v_name) > 50 then
    raise exception 'Name must be between 1 and 50 characters.';
  end if;

  if char_length(v_message) < 1 or char_length(v_message) > 500 then
    raise exception 'Message must be between 1 and 500 characters.';
  end if;

  insert into public.birthday_wishes (name, message, heart_count)
  values (v_name, v_message, 1)
  returning id into v_id;

  return v_id;
end;
$$;

-- 5. Secure RPC for incrementing heart clicks (returns nothing publicly)
create or replace function public.increment_wish_heart(
  p_wish_id uuid
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.birthday_wishes
  set heart_count = heart_count + 1
  where id = p_wish_id;
end;
$$;

-- Grant execute permissions on RPCs to public (anon) and authenticated roles
grant execute on function public.submit_birthday_wish(text, text) to anon, authenticated;
grant execute on function public.increment_wish_heart(uuid) to anon, authenticated;

-- Revoke direct table write/read access from anon
revoke select, insert, update, delete on public.birthday_wishes from anon;
grant select on public.birthday_wishes to authenticated;
