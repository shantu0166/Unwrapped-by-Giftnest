create table if not exists public.waitlist (
  plan text not null check (plan in ('plus', 'premium')),
  email text not null check (char_length(email) between 5 and 254),
  created_at timestamptz not null default now(),
  primary key (plan, email)
);

alter table public.waitlist enable row level security;
revoke all on table public.waitlist from public, anon, authenticated;
grant insert on table public.waitlist to service_role;

drop policy if exists "waitlist_insert_service_role" on public.waitlist;
create policy "waitlist_insert_service_role" on public.waitlist
  for insert to service_role
  with check (plan in ('plus', 'premium') and char_length(email) between 5 and 254);
