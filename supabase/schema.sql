create table if not exists public.gifts (
  slug text primary key,
  template text not null,
  plan text not null,
  to_name text not null,
  from_name text not null,
  message text not null,
  order_id text unique,
  paid boolean not null default false,
  delete_token text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '90 days'
);

-- Only the server (secret / service_role key) may touch this table.
-- anon and authenticated get no table privileges and no policies, so RLS denies by default.
alter table public.gifts enable row level security;
revoke all on table public.gifts from public, anon, authenticated;
grant select, insert, update on table public.gifts to service_role;

drop policy if exists "gifts_select_service_role" on public.gifts;
create policy "gifts_select_service_role" on public.gifts
  for select to service_role
  using (true);

drop policy if exists "gifts_insert_service_role" on public.gifts;
create policy "gifts_insert_service_role" on public.gifts
  for insert to service_role
  with check (
    char_length(slug) between 16 and 64
    and char_length(template) between 1 and 64
    and plan in ('free', 'clean')
    and char_length(to_name) between 1 and 40
    and char_length(from_name) between 1 and 40
    and char_length(message) between 1 and 280
    and char_length(delete_token) between 16 and 64
    and (order_id is null or char_length(order_id) <= 64)
  );

drop policy if exists "gifts_update_service_role" on public.gifts;
create policy "gifts_update_service_role" on public.gifts
  for update to service_role
  using (true)
  with check (
    plan in ('free', 'clean')
    and char_length(to_name) between 1 and 40
    and char_length(from_name) between 1 and 40
    and char_length(message) between 1 and 280
    and (order_id is null or char_length(order_id) <= 64)
  );
