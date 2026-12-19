alter table public.site_settings add column intro_video_path text, add column intro_poster_path text;
alter table public.services add column preview_video_path text, add column preview_poster_path text;

create table public.reels (
  id uuid primary key default gen_random_uuid(),
  video_path text not null,
  poster_path text not null,
  platform text not null check (platform in ('tiktok','instagram','youtube')),
  views text,
  post_url text,
  in_hero boolean not null default false,
  caption_en text,
  caption_es text,
  is_placeholder boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0
);

create index reels_published_sort_idx on public.reels (published, sort_order);
alter table public.reels enable row level security;
create policy "published" on public.reels for select to anon, authenticated using (published);
create policy "admin" on public.reels for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create table public.about_photos (
  id uuid primary key default gen_random_uuid(),
  image_path text not null,
  alt_en text,
  alt_es text,
  caption_en text,
  caption_es text,
  is_placeholder boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0
);

create index about_photos_published_sort_idx on public.about_photos (published, sort_order);
alter table public.about_photos enable row level security;
create policy "published" on public.about_photos for select to anon, authenticated using (published);
create policy "admin" on public.about_photos for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
