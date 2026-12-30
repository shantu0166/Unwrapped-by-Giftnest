create table if not exists public.user_events (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  event_type text not null,
  gift_id text,
  occasion text,
  meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint user_events_type_check check (event_type in ('created', 'opened', 'shared', 'reaction', 'plan_purchased')),
  constraint user_events_user_check check (char_length(user_id) between 8 and 64),
  constraint user_events_meta_check check (jsonb_typeof(meta) = 'object')
);

create index if not exists user_events_user_created_idx on public.user_events (user_id, created_at desc);
create index if not exists user_events_type_idx on public.user_events (event_type);

alter table public.user_events enable row level security;

revoke all on table public.user_events from public, anon, authenticated;
grant select, insert, delete on table public.user_events to service_role;
