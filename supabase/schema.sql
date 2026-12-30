create table if not exists public.gifts (
  slug text primary key,
  template text not null,
  plan text not null,
  to_name text not null,
  from_name text not null,
  message text not null,
  photo_url text,
  music_url text,
  video_url text,
  custom_animation boolean not null default false,
  password_hash text,
  order_id text unique,
  paid boolean not null default false,
  status text not null default 'pending',
  delete_token text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  constraint gifts_plan_check check (plan in ('free', 'plus', 'premium')),
  constraint gifts_status_check check (status in ('pending', 'active')),
  constraint gifts_paid_status_check check (paid = (status = 'active')),
  constraint gifts_expiry_check check (expires_at > created_at),
  constraint gifts_free_limits_check check (
    plan <> 'free' or (
      photo_url is null and music_url is null and video_url is null
      and custom_animation = false and password_hash is null
      and paid and status = 'active'
    )
  ),
  constraint gifts_plus_limits_check check (
    plan <> 'plus' or (video_url is null and custom_animation = false and password_hash is null)
  )
);

-- Keep an existing gifts table in step if this file is re-run.
alter table public.gifts add column if not exists photo_url text;
alter table public.gifts add column if not exists music_url text;
alter table public.gifts add column if not exists video_url text;
alter table public.gifts add column if not exists custom_animation boolean not null default false;
alter table public.gifts add column if not exists password_hash text;
alter table public.gifts add column if not exists status text not null default 'pending';
alter table public.gifts alter column expires_at set default now() + interval '7 days';
update public.gifts set status = 'active' where paid and status = 'pending';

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
    and plan in ('free', 'plus', 'premium')
    and status in ('pending', 'active')
    and paid = (status = 'active')
    and char_length(to_name) between 1 and 40
    and char_length(from_name) between 1 and 40
    and char_length(message) between 1 and 280
    and char_length(delete_token) between 16 and 64
    and (order_id is null or char_length(order_id) between 1 and 64)
    and (photo_url is null or char_length(photo_url) <= 600)
    and (music_url is null or char_length(music_url) <= 600)
    and (video_url is null or char_length(video_url) <= 600)
    and (password_hash is null or char_length(password_hash) <= 200)
    and expires_at > created_at
    and (
      (plan = 'free' and paid and photo_url is null and music_url is null and video_url is null and custom_animation = false and password_hash is null)
      or (plan = 'plus' and video_url is null and custom_animation = false and password_hash is null)
      or plan = 'premium'
    )
  );

drop policy if exists "gifts_update_service_role" on public.gifts;
create policy "gifts_update_service_role" on public.gifts
  for update to service_role
  using (true)
  with check (
    plan in ('free', 'plus', 'premium')
    and status in ('pending', 'active')
    and paid = (status = 'active')
    and char_length(to_name) between 1 and 40
    and char_length(from_name) between 1 and 40
    and char_length(message) between 1 and 280
    and (order_id is null or char_length(order_id) between 1 and 64)
    and (photo_url is null or char_length(photo_url) <= 600)
    and (music_url is null or char_length(music_url) <= 600)
    and (video_url is null or char_length(video_url) <= 600)
    and (password_hash is null or char_length(password_hash) <= 200)
    and (
      (plan = 'free' and photo_url is null and music_url is null and video_url is null and custom_animation = false and password_hash is null)
      or (plan = 'plus' and video_url is null and custom_animation = false and password_hash is null)
      or plan = 'premium'
    )
  );
