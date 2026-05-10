-- Extensions
create extension if not exists "pgcrypto";

-- Profiles (1:1 with auth.users)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  subscription_status text not null default 'inactive'
    check (subscription_status in ('inactive', 'trialing', 'active', 'past_due', 'canceled')),
  stripe_customer_id text,
  stripe_subscription_id text,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index profiles_subscription_status_idx on public.profiles (subscription_status);

-- Alerts feed (written only by service role / worker)
create table public.alerts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  event_time timestamptz not null default now(),
  ticker text not null,
  watch_bucket text not null
    check (watch_bucket in ('price_float', 'ipo', 'high_short_interest')),
  news_title text not null,
  news_source text not null,
  news_url text,
  news_excerpt text,
  sec_summary text,
  sec_links jsonb not null default '[]'::jsonb,
  intensity_score smallint not null check (intensity_score between 1 and 5),
  persistence_note text not null,
  risk_level text not null check (risk_level in ('low', 'medium', 'high')),
  analysis_version text not null default 'mock-1',
  worker_run_id uuid,
  dedupe_key text not null unique,
  raw_debug jsonb
);

create index alerts_created_at_idx on public.alerts (created_at desc);
create index alerts_event_time_idx on public.alerts (event_time desc);
create index alerts_ticker_idx on public.alerts (ticker);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- updated_at touch
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- RLS
alter table public.profiles enable row level security;
alter table public.alerts enable row level security;

create policy "Users can select own profile"
  on public.profiles for select
  to authenticated
  using (id = auth.uid());

-- No insert/update/delete on profiles from client (Stripe webhook uses service role)

create policy "Subscribers can read alerts"
  on public.alerts for select
  to authenticated
  using (
    exists (
      select 1
      from public.profiles p
      where p.id = auth.uid()
        and p.subscription_status in ('active', 'trialing')
    )
  );

-- Optional: expose alerts to anon is denied by default (no policy)

comment on table public.alerts is 'Day-trading info feed rows; no buy/sell advice fields.';
comment on table public.profiles is 'App user profile and subscription state.';
