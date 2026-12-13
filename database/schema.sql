create table if not exists public.portfolio_events (
  id bigint generated always as identity primary key,
  event text not null check (event in ('page_view','cv_view','cv_download','linkedin_click','contact_click')),
  created_at timestamptz not null default now()
);
alter table public.portfolio_events enable row level security;
revoke all on table public.portfolio_events from anon, authenticated;
grant insert, select on table public.portfolio_events to service_role;
grant usage, select on sequence public.portfolio_events_id_seq to service_role;
create index if not exists portfolio_events_created_idx on public.portfolio_events(created_at);
-- Private reporting via SQL editor:
-- select event, count(*) from public.portfolio_events group by event;