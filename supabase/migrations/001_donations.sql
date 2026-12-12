-- Aurora Kidz · 001: the team's record of every donation (app/lib/donations.ts).
-- Run the files of supabase/migrations/ once each, in order: Supabase → SQL Editor → New query → paste → Run.
--
-- The site reaches this table from its server only, with the secret key (SUPABASE_SERVICE_ROLE_KEY).
-- Row Level Security is on with no policy: the public keys (anon / publishable) can read or write nothing.

create table if not exists public.donations (
  id           uuid primary key default gen_random_uuid(),
  -- 'saspay': paid on the site; 'manual': received outside the site, typed in /admin
  source       text not null check (source in ('saspay', 'manual')),
  mission      integer not null check (mission > 0),
  method       text not null check (method in ('mobile', 'card', 'cash', 'transfer', 'other')),
  network      text,
  amount       numeric(14, 2) not null check (amount > 0),
  currency     text not null check (currency in ('CDF', 'USD')),
  -- an online donation is 'paid' only once SasPay's verification answered SUCCESS
  status       text not null default 'pending' check (status in ('pending', 'paid', 'failed')),
  first_name   text,
  last_name    text,
  email        text,
  phone        text,
  -- the donor agrees to be named among the donors
  cite         boolean not null default false,
  -- SasPay: the payment id (mobile money) or the payment page id (card)
  saspay_id    uuid unique,
  payment_id   uuid,
  reference    text,
  note         text,
  lang         text,
  -- date the money was received (manual donations)
  received_on  date,
  -- francs for one dollar on the day it was recorded (app/lib/currency.ts), for the books
  cdf_per_usd  numeric(12, 4),
  created_at   timestamptz not null default now(),
  paid_at      timestamptz
);

create index if not exists donations_mission_idx on public.donations (mission, source, status);
create index if not exists donations_created_idx on public.donations (created_at desc);

alter table public.donations enable row level security;
revoke all on table public.donations from anon, authenticated;
