-- Team Lunch Planner schema for Supabase

create extension if not exists pg_trgm;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.restaurants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  cuisine text not null,
  price_level text not null check (price_level in ('$', '$$', '$$$', '$$$$')),
  walking_minutes integer not null check (walking_minutes > 0 and walking_minutes <= 90),
  rating numeric(2,1) not null check (rating >= 1.0 and rating <= 5.0),
  dietary_tags text[] not null default '{}',
  image_url text,
  notes text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create unique index if not exists restaurants_name_unique_ci
  on public.restaurants (lower(name));

-- Helps catch near-duplicate names (e.g. Taco Forge vs Taco-Forge)
create index if not exists restaurants_name_trgm_idx
  on public.restaurants using gin (name gin_trgm_ops);

create table if not exists public.votes (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  week_key text not null,
  created_at timestamptz not null default now(),
  unique (restaurant_id, user_id, week_key)
);

create index if not exists votes_week_idx on public.votes (week_key);

create table if not exists public.favourites (
  id uuid primary key default gen_random_uuid(),
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (restaurant_id, user_id)
);

-- Row level security
alter table public.profiles enable row level security;
alter table public.restaurants enable row level security;
alter table public.votes enable row level security;
alter table public.favourites enable row level security;

create policy "Profiles are viewable by authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Restaurants are readable by authenticated users"
  on public.restaurants for select
  to authenticated
  using (true);

create policy "Authenticated users can insert restaurants"
  on public.restaurants for insert
  to authenticated
  with check (auth.uid() = created_by or created_by is null);

create policy "Votes are readable by authenticated users"
  on public.votes for select
  to authenticated
  using (true);

create policy "Users can insert own vote"
  on public.votes for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can delete own vote"
  on public.votes for delete
  to authenticated
  using (auth.uid() = user_id);

create policy "Users manage own favourites"
  on public.favourites for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Weekly winner query example
-- select r.*, count(v.id) as weekly_votes
-- from public.restaurants r
-- left join public.votes v
--   on v.restaurant_id = r.id and v.week_key = '2026-W13'
-- group by r.id
-- order by weekly_votes desc, r.rating desc
-- limit 1;
