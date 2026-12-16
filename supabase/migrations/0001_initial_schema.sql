-- Initial schema for Arcana Atelier (tarrot-game)
-- Every user-owned table has Row-Level Security enabled with explicit auth.uid() = user_id policies.

create extension if not exists pgcrypto;

-- Helper trigger function to maintain updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- 1. User profiles & preferences
create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  preferred_locale text not null default 'en' check (preferred_locale in ('en', 'vi')),
  allow_reversed boolean not null default true,
  reputation_points integer not null default 0 check (reputation_points >= 0),
  equipped_card_back text not null default 'classic_ivory',
  equipped_tablecloth text not null default 'emerald_baize',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "profiles_insert_own"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "profiles_update_own"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "profiles_delete_own"
  on public.profiles
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- 2. Saved tarot readings (client-generated UUID for idempotent Guest-to-Cloud sync)
create table if not exists public.readings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  mode text not null check (mode in ('free', 'story')),
  spread_id text not null,
  topic text not null,
  question text not null default '',
  drawn_cards jsonb not null default '[]'::jsonb,
  interpretation_summary text not null default '',
  ai_synthesis text,
  user_notes text not null default '',
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_readings_user_created_at
  on public.readings (user_id, created_at desc);

alter table public.readings enable row level security;

create policy "readings_select_own"
  on public.readings
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "readings_insert_own"
  on public.readings
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "readings_update_own"
  on public.readings
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "readings_delete_own"
  on public.readings
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- 3. Compendium card unlocks & draw counts
create table if not exists public.compendium_unlocks (
  user_id uuid not null references auth.users (id) on delete cascade,
  card_id text not null,
  times_drawn_upright integer not null default 0 check (times_drawn_upright >= 0),
  times_drawn_reversed integer not null default 0 check (times_drawn_reversed >= 0),
  unlocked_at timestamptz not null default timezone('utc', now()),
  primary key (user_id, card_id)
);

alter table public.compendium_unlocks enable row level security;

create policy "compendium_unlocks_select_own"
  on public.compendium_unlocks
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "compendium_unlocks_insert_own"
  on public.compendium_unlocks
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "compendium_unlocks_update_own"
  on public.compendium_unlocks
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "compendium_unlocks_delete_own"
  on public.compendium_unlocks
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- 4. Cosmetic unlocks
create table if not exists public.cosmetic_unlocks (
  user_id uuid not null references auth.users (id) on delete cascade,
  cosmetic_id text not null,
  unlocked_at timestamptz not null default timezone('utc', now()),
  primary key (user_id, cosmetic_id)
);

alter table public.cosmetic_unlocks enable row level security;

create policy "cosmetic_unlocks_select_own"
  on public.cosmetic_unlocks
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "cosmetic_unlocks_insert_own"
  on public.cosmetic_unlocks
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "cosmetic_unlocks_update_own"
  on public.cosmetic_unlocks
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "cosmetic_unlocks_delete_own"
  on public.cosmetic_unlocks
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- 5. Story campaign progress
create table if not exists public.story_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  chapter_id text not null,
  current_node_id text not null,
  trust_score integer not null default 0,
  ending_id text,
  completed_at timestamptz,
  primary key (user_id, chapter_id)
);

alter table public.story_progress enable row level security;

create policy "story_progress_select_own"
  on public.story_progress
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "story_progress_insert_own"
  on public.story_progress
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "story_progress_update_own"
  on public.story_progress
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "story_progress_delete_own"
  on public.story_progress
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- 6. Daily AI usage quota tracking
create table if not exists public.ai_usage_daily (
  user_id uuid not null references auth.users (id) on delete cascade,
  usage_date date not null default current_date,
  request_count integer not null default 0 check (request_count >= 0),
  primary key (user_id, usage_date)
);

alter table public.ai_usage_daily enable row level security;

create policy "ai_usage_daily_select_own"
  on public.ai_usage_daily
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "ai_usage_daily_insert_own"
  on public.ai_usage_daily
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "ai_usage_daily_update_own"
  on public.ai_usage_daily
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "ai_usage_daily_delete_own"
  on public.ai_usage_daily
  for delete
  to authenticated
  using (auth.uid() = user_id);
