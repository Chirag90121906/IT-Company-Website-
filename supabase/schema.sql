-- AETHERON — Supabase / PostgreSQL schema
--
-- Apply in the Supabase SQL editor (or `supabase db push`) on a project you own.
-- The site's API functions use the service-role key for writes and reads; the
-- policies below are a second line of defence if a client ever queries directly.
--
-- Required environment variables are listed in .env.example.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

-- ---------------------------------------------------------------------------
-- Client projects
-- ---------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 160),
  status text not null default 'discovery',
  progress integer not null default 0 check (progress between 0 and 100),
  summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_client_id_idx on public.projects (client_id);

create table if not exists public.milestones (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  status text not null default 'upcoming' check (status in ('upcoming', 'in_progress', 'complete')),
  due_date date,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists milestones_project_id_idx on public.milestones (project_id);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 200),
  url text,
  created_at timestamptz not null default now()
);

create index if not exists documents_project_id_idx on public.documents (project_id);

create or replace function public.can_access_project(target uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.projects p
    where p.id = target
      and (p.client_id = auth.uid() or public.is_admin())
  );
$$;

grant execute on function public.can_access_project(uuid) to authenticated;

alter table public.projects enable row level security;
alter table public.milestones enable row level security;
alter table public.documents enable row level security;

drop policy if exists "clients read own projects" on public.projects;
create policy "clients read own projects"
  on public.projects for select
  to authenticated
  using (client_id = auth.uid() or public.is_admin());

drop policy if exists "clients read own milestones" on public.milestones;
create policy "clients read own milestones"
  on public.milestones for select
  to authenticated
  using (public.can_access_project(project_id));

drop policy if exists "clients read own documents" on public.documents;
create policy "clients read own documents"
  on public.documents for select
  to authenticated
  using (public.can_access_project(project_id));

-- No insert/update/delete policies for clients: an administrator (service role
-- or an authenticated admin) manages project data.

-- ---------------------------------------------------------------------------
-- Booking requests
-- ---------------------------------------------------------------------------
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  email text not null,
  company text,
  purpose text not null,
  notes text,
  slot timestamptz not null,
  timezone text not null,
  status text not null default 'requested' check (status in ('requested', 'confirmed', 'cancelled')),
  created_at timestamptz not null default now()
);

-- Prevent duplicate active bookings for the same slot.
create unique index if not exists bookings_active_slot_key
  on public.bookings (slot)
  where status in ('requested', 'confirmed');

create index if not exists bookings_email_idx on public.bookings (email);

alter table public.bookings enable row level security;
-- Intentionally no public policies: requests are written by the service role
-- after server-side validation. Administrators can add their own policies.

-- ---------------------------------------------------------------------------
-- Inquiries / estimator briefs
-- ---------------------------------------------------------------------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  service text,
  budget text,
  details text not null,
  source text not null default 'contact' check (source in ('contact', 'estimator', 'booking')),
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

-- ---------------------------------------------------------------------------
-- Careers
-- ---------------------------------------------------------------------------
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  team text not null,
  location text not null,
  type text not null,
  description text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs (id) on delete set null,
  role text,
  name text not null,
  email text not null,
  note text,
  resume_path text,
  created_at timestamptz not null default now()
);

-- Existing installations: add the role label used by api/apply.js.
alter table public.applications add column if not exists role text;

alter table public.jobs enable row level security;
alter table public.applications enable row level security;

drop policy if exists "published jobs are public" on public.jobs;
create policy "published jobs are public"
  on public.jobs for select
  to anon, authenticated
  using (published = true);

-- Applications are written by the service role after validation; no public read.

-- ---------------------------------------------------------------------------
-- Optional storage buckets
-- ---------------------------------------------------------------------------
-- Create these in Supabase Storage and keep them private:
--   documents  — client-shared files, served through signed URLs
--   resumes    — job applications, readable only by administrators
--
-- insert into storage.buckets (id, name, public) values
--   ('documents', 'documents', false),
--   ('resumes', 'resumes', false)
-- on conflict (id) do nothing;
