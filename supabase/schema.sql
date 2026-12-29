create table gifts (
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
-- No policies: only the server (secret key) can read or write.
alter table gifts enable row level security;
grant select, insert, update on table public.gifts to service_role;
