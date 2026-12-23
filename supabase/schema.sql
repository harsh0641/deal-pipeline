create table deals (
  id text primary key,
  address text not null,
  city text not null,
  list_price numeric not null,
  arv_estimate numeric,
  repair_estimate numeric,
  seller_name text not null,
  stage text not null check (stage in ('lead','evaluating','offer_made','negotiating','under_contract','closed','dead')),
  next_step text,
  next_step_due date,
  closing_date date,
  dead_reason text,
  last_activity_at timestamptz not null default now()
);
create table activities (
  id bigint generated always as identity primary key,
  deal_id text not null references deals(id) on delete cascade,
  note text not null,
  created_at timestamptz not null default now()
);
alter table deals enable row level security;
alter table activities enable row level security;
grant select, insert, update, delete on public.deals, public.activities to service_role;
grant usage, select on all sequences in schema public to service_role;