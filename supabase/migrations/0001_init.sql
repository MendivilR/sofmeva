-- sofmeva.com initial schema (BLUEPRINT §6)

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Tables (§6.1)
-- ---------------------------------------------------------------------------
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table public.site_settings (
  id smallint primary key default 1 check (id = 1),
  contact_email text not null,
  whatsapp_number text,
  sms_number text,
  cal_link text,
  instagram_url text,
  tiktok_url text,
  youtube_url text,
  linkedin_url text,
  resume_path text,
  hero_video_path text,
  hero_poster_path text,
  about_photo_path text,
  available_for_work boolean not null default true,
  available_for_projects boolean not null default true,
  updated_at timestamptz not null default now()
);

create table public.stats (
  id uuid primary key default gen_random_uuid(),
  value text not null,
  label_en text not null,
  label_es text,
  sort_order int not null default 0,
  published boolean not null default true
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_en text not null,
  title_es text,
  description_en text not null,
  description_es text,
  deliverables_en text[] not null default '{}',
  deliverables_es text[] not null default '{}',
  sort_order int not null default 0,
  published boolean not null default true
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_en text not null,
  name_es text,
  sort_order int not null default 0
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_en text not null,
  title_es text,
  client text,
  category_id uuid references public.categories (id) on delete set null,
  year smallint,
  platforms text[] not null default '{}'
    check (platforms <@ array['tiktok', 'youtube', 'instagram', 'print', 'web']::text[]),
  role_en text,
  role_es text,
  summary_en text not null,
  summary_es text,
  challenge_en text,
  challenge_es text,
  approach_en text,
  approach_es text,
  results_en text,
  results_es text,
  metrics jsonb not null default '[]'::jsonb check (jsonb_typeof(metrics) = 'array'),
  tools text[] not null default '{}',
  cover_image_path text not null,
  cover_video_path text,
  cover_aspect text not null default '4:5' check (cover_aspect in ('9:16', '4:5', '1:1', '16:9')),
  featured boolean not null default false,
  published boolean not null default false,
  sort_order int not null default 0,
  seo_description_en text,
  seo_description_es text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.project_media (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  kind text not null check (kind in ('image', 'video', 'embed')),
  storage_path text,
  embed_url text,
  poster_path text,
  aspect text check (aspect is null or aspect in ('9:16', '4:5', '1:1', '16:9')),
  alt_en text,
  alt_es text,
  caption_en text,
  caption_es text,
  sort_order int not null default 0,
  constraint project_media_source check (
    (kind in ('image', 'video') and storage_path is not null)
    or (kind = 'embed' and embed_url is not null)
  )
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote_en text not null,
  quote_es text,
  author_name text not null,
  author_role text,
  company text,
  avatar_path text,
  is_placeholder boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0
);

create table public.brand_logos (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_path text not null,
  url text,
  is_placeholder boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  company text,
  inquiry_type text check (inquiry_type in ('project', 'job', 'other')),
  services text[] not null default '{}',
  message text not null,
  locale text check (locale in ('en', 'es')),
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  email_sent boolean not null default false,
  ip_hash text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------
create index projects_published_featured_sort_idx on public.projects (published, featured, sort_order);
create index projects_category_idx on public.projects (category_id);
create index project_media_project_sort_idx on public.project_media (project_id, sort_order);
create index messages_status_created_idx on public.messages (status, created_at desc);
create index messages_ip_hash_created_idx on public.messages (ip_hash, created_at);

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

create trigger site_settings_set_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Security (§6.2)
-- ---------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

alter table public.admins enable row level security;
alter table public.site_settings enable row level security;
alter table public.stats enable row level security;
alter table public.services enable row level security;
alter table public.categories enable row level security;
alter table public.projects enable row level security;
alter table public.project_media enable row level security;
alter table public.testimonials enable row level security;
alter table public.brand_logos enable row level security;
alter table public.messages enable row level security;

-- admins: no policies → nobody but the service role / SQL can read or write.

-- Published content: public reads published rows, admin reads and writes everything.
create policy "stats: public read published" on public.stats
  for select to anon, authenticated using (published or public.is_admin());
create policy "stats: admin insert" on public.stats
  for insert to authenticated with check (public.is_admin());
create policy "stats: admin update" on public.stats
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "stats: admin delete" on public.stats
  for delete to authenticated using (public.is_admin());

create policy "services: public read published" on public.services
  for select to anon, authenticated using (published or public.is_admin());
create policy "services: admin insert" on public.services
  for insert to authenticated with check (public.is_admin());
create policy "services: admin update" on public.services
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "services: admin delete" on public.services
  for delete to authenticated using (public.is_admin());

create policy "projects: public read published" on public.projects
  for select to anon, authenticated using (published or public.is_admin());
create policy "projects: admin insert" on public.projects
  for insert to authenticated with check (public.is_admin());
create policy "projects: admin update" on public.projects
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "projects: admin delete" on public.projects
  for delete to authenticated using (public.is_admin());

create policy "testimonials: public read published" on public.testimonials
  for select to anon, authenticated using (published or public.is_admin());
create policy "testimonials: admin insert" on public.testimonials
  for insert to authenticated with check (public.is_admin());
create policy "testimonials: admin update" on public.testimonials
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "testimonials: admin delete" on public.testimonials
  for delete to authenticated using (public.is_admin());

create policy "brand_logos: public read published" on public.brand_logos
  for select to anon, authenticated using (published or public.is_admin());
create policy "brand_logos: admin insert" on public.brand_logos
  for insert to authenticated with check (public.is_admin());
create policy "brand_logos: admin update" on public.brand_logos
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "brand_logos: admin delete" on public.brand_logos
  for delete to authenticated using (public.is_admin());

-- project_media: visible when its project is published.
create policy "project_media: public read if project published" on public.project_media
  for select to anon, authenticated using (
    public.is_admin()
    or exists (
      select 1 from public.projects p
      where p.id = project_media.project_id and p.published
    )
  );
create policy "project_media: admin insert" on public.project_media
  for insert to authenticated with check (public.is_admin());
create policy "project_media: admin update" on public.project_media
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "project_media: admin delete" on public.project_media
  for delete to authenticated using (public.is_admin());

-- categories: public read, admin writes.
create policy "categories: public read" on public.categories
  for select to anon, authenticated using (true);
create policy "categories: admin insert" on public.categories
  for insert to authenticated with check (public.is_admin());
create policy "categories: admin update" on public.categories
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "categories: admin delete" on public.categories
  for delete to authenticated using (public.is_admin());

-- site_settings: public read, admin update only (single row).
create policy "site_settings: public read" on public.site_settings
  for select to anon, authenticated using (true);
create policy "site_settings: admin update" on public.site_settings
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- messages: no public access. Inserts come only from the service role (contact action),
-- which bypasses RLS. Admin can read, update and delete.
create policy "messages: admin read" on public.messages
  for select to authenticated using (public.is_admin());
create policy "messages: admin update" on public.messages
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "messages: admin delete" on public.messages
  for delete to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Storage (§6.3)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  52428800,
  array[
    'image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml',
    'video/mp4', 'application/pdf'
  ]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- The bucket is public, so /object/public/media/... URLs work without a select policy.
-- Listing objects is admin-only so drafts are not discoverable.
create policy "media: admin read" on storage.objects
  for select to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media: admin insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "media: admin update" on storage.objects
  for update to authenticated
  using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());
create policy "media: admin delete" on storage.objects
  for delete to authenticated using (bucket_id = 'media' and public.is_admin());
