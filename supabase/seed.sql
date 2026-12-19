-- sofmeva.com seed (BLUEPRINT §6.4). Copy from §9.6, §9.7 and §9.10.

insert into public.site_settings (
  id, contact_email, whatsapp_number, sms_number, cal_link,
  instagram_url, tiktok_url, youtube_url, linkedin_url,
  available_for_work, available_for_projects
) values (
  1, 'hello@sofmeva.com', '13475551234', '+13475551234', 'sofmeva/intro-call',
  'https://www.instagram.com/', 'https://www.tiktok.com/', 'https://www.youtube.com/', 'https://www.linkedin.com/',
  true, true
);

insert into public.stats (value, label_en, label_es, sort_order) values
  ('7M+', 'views generated', 'vistas generadas', 1),
  ('1.1M+', 'likes earned', 'likes obtenidos', 2),
  ('5', 'creative services', 'servicios creativos', 3),
  ('2', 'languages, one voice', 'idiomas, una sola voz', 4);

insert into public.services (slug, title_en, title_es, description_en, description_es, deliverables_en, deliverables_es, sort_order) values
  (
    'social-media',
    'Social Media Marketing & Management', 'Marketing y gestión de redes',
    'Strategy, content calendars and community management that keep your brand consistent and growing.',
    'Estrategia, calendarios de contenido y gestión de comunidad para que tu marca crezca con constancia.',
    array['Content strategy', 'Monthly calendar', 'Community management', 'Monthly report'],
    array['Estrategia de contenido', 'Calendario mensual', 'Gestión de comunidad', 'Reporte mensual'],
    1
  ),
  (
    'content-creation',
    'Content Creation', 'Creación de contenido',
    'Short-form video for TikTok, Reels and YouTube, from concept and script to shoot and edit.',
    'Video corto para TikTok, Reels y YouTube, del concepto y guion a la grabación y edición.',
    array['Concepts & scripts', 'Filming', 'Editing', 'UGC-style videos'],
    array['Conceptos y guiones', 'Grabación', 'Edición', 'Videos estilo UGC'],
    2
  ),
  (
    'graphic-design',
    'Graphic Design', 'Diseño gráfico',
    'Scroll-stopping graphics, carousels and campaign assets that look like your brand.',
    'Gráficos, carruseles y piezas de campaña que detienen el scroll y se ven como tu marca.',
    array['Social graphics', 'Carousels', 'Campaign assets', 'Brand templates'],
    array['Gráficos para redes', 'Carruseles', 'Piezas de campaña', 'Plantillas de marca'],
    3
  ),
  (
    'photography',
    'Photography', 'Fotografía',
    'Product, lifestyle and portrait photography with an editorial eye.',
    'Fotografía de producto, lifestyle y retrato con mirada editorial.',
    array['Product shoots', 'Lifestyle sessions', 'Retouching'],
    array['Sesiones de producto', 'Sesiones lifestyle', 'Retoque'],
    4
  ),
  (
    'writing',
    'Writing', 'Redacción',
    'Captions, scripts and copy in English and Spanish that sound human and sell.',
    'Captions, guiones y textos en inglés y español que suenan humanos y venden.',
    array['Captions', 'Video scripts', 'Campaign copy', 'Translation & transcreation'],
    array['Captions', 'Guiones de video', 'Copy de campaña', 'Traducción y transcreación'],
    5
  );

insert into public.categories (slug, name_en, name_es, sort_order) values
  ('social-media', 'Social media', 'Redes sociales', 1),
  ('content-creation', 'Content creation', 'Creación de contenido', 2),
  ('graphic-design', 'Graphic design', 'Diseño gráfico', 3),
  ('photography', 'Photography', 'Fotografía', 4);

insert into public.testimonials (quote_en, quote_es, author_name, author_role, company, is_placeholder, sort_order) values
  (
    'Sofia understood our brand from day one. Her videos outperformed everything we''d posted before.',
    'Sofia entendió nuestra marca desde el primer día. Sus videos superaron todo lo que habíamos publicado antes.',
    'Client Name', 'Marketing Lead', 'Brand', true, 1
  ),
  (
    'Fast, creative and incredibly detail-oriented. A dream to work with.',
    'Rápida, creativa e increíblemente detallista. Un sueño trabajar con ella.',
    'Client Name', 'Founder', 'Brand', true, 2
  ),
  (
    'She brought ideas we never would have thought of, in two languages.',
    'Trajo ideas que nunca se nos habrían ocurrido, en dos idiomas.',
    'Client Name', 'Creator', null, true, 3
  );

insert into public.brand_logos (name, logo_path, is_placeholder, sort_order) values
  ('Brand 1', 'logos/placeholder-1.svg', true, 1),
  ('Brand 2', 'logos/placeholder-2.svg', true, 2),
  ('Brand 3', 'logos/placeholder-3.svg', true, 3),
  ('Brand 4', 'logos/placeholder-4.svg', true, 4),
  ('Brand 5', 'logos/placeholder-5.svg', true, 5),
  ('Brand 6', 'logos/placeholder-6.svg', true, 6);

-- Example projects: drafts (published = false) so they never show on the live site.
insert into public.projects (
  slug, title_en, title_es, client, category_id, year, platforms,
  role_en, role_es, summary_en, summary_es, metrics, tools,
  cover_image_path, cover_aspect, featured, published, sort_order
) values
  (
    'glow-campaign', 'Glow campaign', 'Campaña Glow', 'Example Beauty Co.',
    (select id from public.categories where slug = 'content-creation'), 2025, array['tiktok', 'instagram'],
    'Concept, filming and editing', 'Concepto, grabación y edición',
    'A short-form video series for a skincare launch.', 'Una serie de videos cortos para el lanzamiento de un skincare.',
    '[{"value": "2.3M", "label_en": "views", "label_es": "vistas"}]'::jsonb, array['CapCut', 'Premiere Pro'],
    'projects/example/glow-cover.jpg', '9:16', true, false, 1
  ),
  (
    'summer-carousels', 'Summer carousels', 'Carruseles de verano', 'Example Lifestyle',
    (select id from public.categories where slug = 'graphic-design'), 2025, array['instagram'],
    'Design', 'Diseño',
    'Carousel templates and campaign graphics for a summer drop.', 'Plantillas de carrusel y gráficos de campaña para un lanzamiento de verano.',
    '[]'::jsonb, array['Canva', 'Illustrator'],
    'projects/example/summer-cover.jpg', '4:5', true, false, 2
  ),
  (
    'studio-portraits', 'Studio portraits', 'Retratos de estudio', null,
    (select id from public.categories where slug = 'photography'), 2024, array['web'],
    'Photography and retouching', 'Fotografía y retoque',
    'Editorial portraits for a creator''s press kit.', 'Retratos editoriales para el press kit de una creadora.',
    '[]'::jsonb, array['Lightroom', 'Photoshop'],
    'projects/example/portraits-cover.jpg', '4:5', false, false, 3
  );

insert into public.reels
  (video_path, poster_path, platform, views, caption_en, caption_es, in_hero, is_placeholder, published, sort_order)
select '/placeholders/hero-loop.mp4', '/placeholders/reel-' || n || '.jpg',
  platform, views, en, es, n <= 3, true, true, n
from (values
  (1, 'tiktok', '2.3M', 'Behind the scenes', 'Tras cámaras'),
  (2, 'instagram', '870K', 'Glow campaign', 'Campaña Glow'),
  (3, 'youtube', '1.1M', 'Studio day', 'Día de estudio'),
  (4, 'youtube', '420K', 'Brooklyn mornings', 'Mañanas en Brooklyn'),
  (5, 'instagram', '650K', 'The edit', 'La edición'),
  (6, 'tiktok', '300K', 'On location', 'En locación')
) as samples(n, platform, views, en, es);

insert into public.about_photos (image_path, alt_en, alt_es, caption_en, caption_es, is_placeholder, published, sort_order)
values
  ('/placeholders/about-1.jpg', 'Diagonal bands of pink and white', 'Franjas diagonales rosas y blancas', 'On set', 'En el set', true, true, 1),
  ('/placeholders/about-2.jpg', 'Diagonal gradient from cream to black', 'Degradado diagonal de crema a negro', 'Brooklyn', 'Brooklyn', true, true, 2),
  ('/placeholders/about-3.jpg', 'Vertical bands of magenta, cream and lime green', 'Franjas verticales de magenta, crema y verde lima', 'UCF · Film', 'UCF · Cine', true, true, 3);
