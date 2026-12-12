-- Aurora Kidz · 002: settings of the whole site, changed from /admin (app/lib/settings.ts).
-- One row per setting, its value in JSON. First one: 'exchange_rate' (app/lib/currency.ts).

create table if not exists public.settings (
  key         text primary key,
  value       jsonb not null,
  updated_at  timestamptz not null default now()
);

alter table public.settings enable row level security;
revoke all on table public.settings from anon, authenticated;
