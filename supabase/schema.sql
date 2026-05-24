-- Sudarshan AI Munshi base schema for Supabase.
-- Apply this in the Supabase SQL editor or as a migration.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.crm_customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  phone text,
  city text,
  language text,
  stage text default 'Lead',
  outstanding_amount numeric(12,2) default 0,
  due_label text,
  notes jsonb not null default '[]'::jsonb,
  tasks jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.sidebar_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  payload jsonb,
  company_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.reply_suggestions (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.crm_customers(id) on delete cascade,
  title text not null,
  tone text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.invoice_drafts (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.crm_customers(id) on delete cascade,
  invoice_number text not null unique,
  customer_name text not null,
  amount numeric(12,2) not null,
  currency text not null default 'INR',
  due_date date,
  status text not null default 'draft',
  created_at timestamptz not null default now()
);

create index if not exists crm_customers_phone_idx on public.crm_customers (phone);
create index if not exists sidebar_events_type_idx on public.sidebar_events (event_type);
create index if not exists reply_suggestions_customer_id_idx on public.reply_suggestions (customer_id);
create index if not exists invoice_drafts_customer_id_idx on public.invoice_drafts (customer_id);

drop trigger if exists crm_customers_set_updated_at on public.crm_customers;
create trigger crm_customers_set_updated_at
before update on public.crm_customers
for each row execute function public.set_updated_at();

alter table public.crm_customers enable row level security;
alter table public.sidebar_events enable row level security;
alter table public.reply_suggestions enable row level security;
alter table public.invoice_drafts enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'crm_customers' and policyname = 'service role full access'
  ) then
    create policy "service role full access" on public.crm_customers
      for all
      using (auth.role() = 'service_role')
      with check (auth.role() = 'service_role');
  end if;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'sidebar_events' and policyname = 'service role full access'
  ) then
    create policy "service role full access" on public.sidebar_events
      for all
      using (auth.role() = 'service_role')
      with check (auth.role() = 'service_role');
  end if;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'reply_suggestions' and policyname = 'service role full access'
  ) then
    create policy "service role full access" on public.reply_suggestions
      for all
      using (auth.role() = 'service_role')
      with check (auth.role() = 'service_role');
  end if;
end $$;

do $$
begin
  if not exists (
    select 1 from pg_policies where schemaname = 'public' and tablename = 'invoice_drafts' and policyname = 'service role full access'
  ) then
    create policy "service role full access" on public.invoice_drafts
      for all
      using (auth.role() = 'service_role')
      with check (auth.role() = 'service_role');
  end if;
end $$;

