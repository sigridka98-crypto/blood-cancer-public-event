create extension if not exists "pgcrypto";

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  organization_name text not null,
  registration_number text not null,
  country text not null,
  email text not null,
  phone text not null,
  website text,
  contact_name text not null,
  contact_role text not null,
  contact_email text not null,
  contact_phone text not null,
  campaign_title text not null,
  short_description text not null check (char_length(short_description) <= 200),
  full_description text not null,
  goal_amount numeric not null check (goal_amount >= 0),
  category text not null,
  video_url text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  file_url text not null,
  file_type text not null,
  file_name text,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists applications_status_idx on public.applications(status);
create index if not exists applications_created_at_idx on public.applications(created_at desc);
create index if not exists documents_application_id_idx on public.documents(application_id);

alter table public.applications enable row level security;
alter table public.documents enable row level security;

drop policy if exists "Public can insert applications" on public.applications;
create policy "Public can insert applications"
on public.applications
for insert
to anon, authenticated
with check (true);

drop policy if exists "Admins can read all applications" on public.applications;
create policy "Admins can read all applications"
on public.applications
for select
to authenticated
using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

drop policy if exists "Admins can update applications" on public.applications;
create policy "Admins can update applications"
on public.applications
for update
to authenticated
using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
with check (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

drop policy if exists "Public can insert documents" on public.documents;
create policy "Public can insert documents"
on public.documents
for insert
to anon, authenticated
with check (true);

drop policy if exists "Admins can read all documents" on public.documents;
create policy "Admins can read all documents"
on public.documents
for select
to authenticated
using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

insert into storage.buckets (id, name, public)
values ('videos', 'videos', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('documents', 'documents', true)
on conflict (id) do nothing;

drop policy if exists "Public can upload videos" on storage.objects;
create policy "Public can upload videos"
on storage.objects
for insert
to anon, authenticated
with check (bucket_id = 'videos');

drop policy if exists "Public can upload documents" on storage.objects;
create policy "Public can upload documents"
on storage.objects
for insert
to anon, authenticated
with check (bucket_id = 'documents');

drop policy if exists "Public can read uploaded assets" on storage.objects;
create policy "Public can read uploaded assets"
on storage.objects
for select
to anon, authenticated
using (bucket_id in ('videos', 'documents'));

drop policy if exists "Admins can manage storage objects" on storage.objects;
create policy "Admins can manage storage objects"
on storage.objects
for all
to authenticated
using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
with check (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');
