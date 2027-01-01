create table if not exists public.gift_extras (
  slug text primary key,
  unlock_at timestamptz,
  mood text,
  timeline jsonb not null default '[]'::jsonb,
  looking_forward text,
  created_at timestamptz not null default now(),
  constraint gift_extras_mood_check check (mood is null or mood in ('birthday', 'anniversary', 'thankyou', 'congratulations', 'festival', 'friendship', 'love', 'apology', 'getwell', 'newyear')),
  constraint gift_extras_timeline_check check (jsonb_typeof(timeline) = 'array'),
  constraint gift_extras_looking_forward_check check (looking_forward is null or char_length(looking_forward) <= 80)
);

-- Keep an existing gift_extras table in step if this file is re-run.
alter table public.gift_extras drop constraint if exists gift_extras_mood_check;
alter table public.gift_extras add constraint gift_extras_mood_check check (mood is null or mood in ('birthday', 'anniversary', 'thankyou', 'congratulations', 'festival', 'friendship', 'love', 'apology', 'getwell', 'newyear'));
alter table public.gift_extras add column if not exists looking_forward text;
alter table public.gift_extras drop constraint if exists gift_extras_looking_forward_check;
alter table public.gift_extras add constraint gift_extras_looking_forward_check check (looking_forward is null or char_length(looking_forward) <= 80);

create table if not exists public.gift_reactions (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  reaction text not null,
  created_at timestamptz not null default now(),
  constraint gift_reactions_reaction_check check (reaction in ('heart', 'clap', 'laugh'))
);

create index if not exists gift_reactions_slug_idx on public.gift_reactions (slug, created_at desc);

alter table public.gift_extras enable row level security;
alter table public.gift_reactions enable row level security;

revoke all on table public.gift_extras from public, anon, authenticated;
revoke all on table public.gift_reactions from public, anon, authenticated;

grant select, insert, update on table public.gift_extras to service_role;
grant select, insert on table public.gift_reactions to service_role;
