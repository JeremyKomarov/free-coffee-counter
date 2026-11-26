-- Free Coffee Counter: initial schema.
-- Single-owner app: every row belongs to the signed-in owner and RLS enforces it.

create table public.shops (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 80),
  address text check (address is null or char_length(address) <= 200),
  lat double precision check (lat is null or lat between -90 and 90),
  lng double precision check (lng is null or lng between -180 and 180),
  cups_required integer not null check (cups_required between 1 and 50),
  created_at timestamptz not null default now()
);

create table public.purchases (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  shop_id uuid not null references public.shops (id) on delete cascade,
  coffee_type text not null default 'Coffee' check (char_length(trim(coffee_type)) between 1 and 40),
  is_free boolean not null default false,
  purchased_at timestamptz not null default now()
);

create index purchases_shop_purchased_idx on public.purchases (shop_id, purchased_at);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  key text not null,
  unlocked_at timestamptz not null default now(),
  unique (owner_id, key)
);

alter table public.shops enable row level security;
alter table public.purchases enable row level security;
alter table public.achievements enable row level security;

create policy "Owner manages own shops" on public.shops
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

create policy "Owner manages own purchases" on public.purchases
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (
    owner_id = (select auth.uid())
    and exists (
      select 1 from public.shops s
      where s.id = shop_id and s.owner_id = (select auth.uid())
    )
  );

create policy "Owner manages own achievements" on public.achievements
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
