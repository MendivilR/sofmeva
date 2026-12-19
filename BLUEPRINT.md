# Blueprint — sofmeva.com · Portafolio de Sofia Mendivil

> **Para quién es este documento:** una instancia nueva de Claude Code (o un desarrollador) que construye el sitio desde cero sin hacer ninguna pregunta. Todo lo necesario está aquí.
> **Idioma:** el plan está en español. El copy del sitio está en inglés (idioma por defecto) con su versión en español.
> **Fecha:** 2026-12-18 · Versiones verificadas contra `registry.npmjs.org` y `nodejs.org` ese mismo día.
> **Repositorio del sitio:** `https://github.com/MendivilR/sofmeva` (este archivo vive en su raíz).
> **Quién construye:** OpenAI Codex implementa cada paso; Claude revisa cada PR para validar y asegurar calidad (sección 15.4).
> **Regla de oro:** no se agregan funciones fuera de este documento. Si algo no está aquí, no va en v1.

---

## Índice

1. Resumen y objetivos
2. Audiencia y estrategia de conversión
3. Marca y dirección de diseño
4. Stack tecnológico (versiones fijadas)
5. Arquitectura
6. Esquema de base de datos
7. Rutas y mapa del sitio
8. Secciones de cada página
9. Copy (EN + ES)
10. Componentes
11. Panel de administración
12. Integraciones
13. Internacionalización (i18n)
14. SEO, rendimiento y accesibilidad
15. Despliegue y entorno
16. Roadmap y orden de construcción (con criterios de aceptación)

Anexo A — `AGENTS.md` (instrucciones para Codex)
Anexo B — Supuestos documentados
Anexo C — `CLAUDE.md` (instrucciones para Claude como revisor)

---

## 1. Resumen y objetivos

**Qué es:** sitio portafolio bilingüe (EN/ES) de **Sofia Mendivil**, freelancer de marketing en redes sociales y creadora de contenido en Brooklyn, NY (raíces en México y Orlando; Film en UCF, minor en Mass Media). Su trabajo: videos de marca, gráficos y contenido de campaña para YouTube y TikTok con **7M+ vistas** y **1.1M+ likes**, con enfoque en marcas de **belleza y lifestyle**.

**Servicios:** social media marketing/management, content creation, graphic design, photography, writing.

**Reemplaza a:** `https://sofiamendivil.my.canva.site/` (Canva, magenta + verde lima).

**Objetivos medibles de v1:**

| # | Objetivo | Cómo se mide |
|---|---|---|
| O1 | Mostrar trabajo y habilidades con impacto | Home + `/work` + casos individuales con video |
| O2 | Convertir visitas en contacto | Clics en "Book a call" (Cal.com), envíos del formulario, clics a WhatsApp/SMS/email (eventos en Vercel Analytics) |
| O3 | Servir a dos públicos: clientes freelance **y** reclutadores | CTA dual en hero y contacto ("Hire me for a project" / "Hiring for a team?") + CV descargable |
| O4 | Que Sofia edite su portafolio sola | `/admin` con CRUD de proyectos, servicios, stats, testimonios, logos y ajustes |
| O5 | Bilingüe sin fricción | Selector EN/ES, inglés por defecto, URLs propias por idioma |

**Fuera de alcance en v1 (explícito):** blog, tienda, precios públicos, pagos, newsletter, multi-usuario en admin, comentarios, chat en vivo, CMS externo, analítica avanzada (GA4/píxeles).

---

## 2. Audiencia y estrategia de conversión

| Segmento | Qué busca | Qué ve primero | CTA principal |
|---|---|---|---|
| **Marcas** (belleza, lifestyle, DTC) | Prueba de resultados, estética, confiabilidad | Hero en video + stats + trabajo destacado | Book a call |
| **Influencers / creadores** | Alguien que edite, gestione y escale su contenido | Servicios + casos de TikTok/YouTube | WhatsApp / Book a call |
| **Reclutadores / equipos** | Perfil, rango de habilidades, CV | About + herramientas + CV | Download résumé / Email |
| **Otros** (agencias, colaboraciones) | Contacto rápido | Contact | Formulario |

**Embudo:** Hero (gancho visual en 3 s) → Prueba social (stats + logos) → Trabajo (videos) → Servicios → Testimonios → Contacto con 4 vías (Cal.com, formulario, WhatsApp, SMS/email).

**Principios de conversión:**
- CTA "Book a call" visible siempre: botón fijo en el header (desktop) y barra inferior fija en móvil.
- Ningún precio. El mensaje es "Every project is custom. Let's talk and I'll send a quote." / "Cada proyecto es distinto. Hablemos y te envío una cotización."
- El formulario pregunta el tipo de consulta (cliente / empleo / otro) para que Sofia priorice.
- Cada caso de estudio termina con un CTA de contacto.

---

## 3. Marca y dirección de diseño

**Dirección:** *Pop editorial evolucionado.* Revista de moda/belleza con energía de redes: tipografía gigante, contraste fuerte, video protagonista, acentos magenta y lima sobre base negro/crema.

### 3.1 Paleta (tokens)

| Token | Hex | Uso |
|---|---|---|
| `--color-ink` | `#0B0B0B` | Texto principal, fondos oscuros (hero, footer) |
| `--color-cream` | `#F6F0E6` | Fondo base de secciones claras |
| `--color-magenta` | `#E6007E` | Acento de marca: titulares grandes, subrayados, hover. **Solo texto ≥ 24 px** sobre crema |
| `--color-magenta-deep` | `#B80065` | Magenta para texto pequeño/links sobre crema (contraste AA) |
| `--color-lime` | `#C8F135` | Botones primarios (texto `ink` encima), stickers, highlights |
| `--color-white` | `#FFFFFF` | Tarjetas sobre crema, texto sobre `ink` |
| `--color-muted` | `#6B6560` | Texto secundario sobre crema |

Reglas: botón primario = fondo lima + texto ink. Botón secundario = borde ink 2 px + texto ink. Sobre fondo ink: texto crema, acento lima. Nunca texto lima sobre crema (no pasa contraste).

### 3.2 Tipografía (Google Fonts vía `next/font/google`, self-hosted automáticamente)

| Rol | Fuente | Detalles |
|---|---|---|
| Display / titulares | **Instrument Serif** (regular + italic) | Titulares 56–160 px, italic para palabras clave ("scroll", "story") |
| UI, cuerpo, números grandes | **Archivo** (variable, ejes `wght` y `wdth`) | Cuerpo 16–18 px; stats en Archivo 800 expandido; labels en mayúsculas con tracking 0.08em |

Escala (rem): 0.875 · 1 · 1.125 · 1.5 · 2.25 · 3.5 · 5.5 · 8 · 10 (solo hero desktop).

### 3.3 Lenguaje visual

- **Grid editorial** de 12 columnas, márgenes generosos, titulares que rompen el grid.
- **Marquee** horizontal con servicios en mayúsculas entre hero y about (lima sobre ink).
- **"Stickers"**: pastillas lima rotadas −4° con texto corto ("7M+ views", "Available for projects").
- **Video primero**: tarjetas de proyecto con video mudo en loop al hacer hover (desktop) o al entrar en viewport (móvil). Formatos verticales 9:16 respetados.
- **Movimiento**: entradas con fade + translate 24 px, 400 ms, ease-out; titulares con reveal por línea. Todo respeta `prefers-reduced-motion` (sin animación y videos en pausa con poster).
- **Fotografía**: en About, collage tipo scrapbook con las fotos de `about_photos`; si no hay, el retrato (`about_photo_path`) como polaroid única con sticker encima.
- **Bordes**: radios pequeños (4 px) en tarjetas; botones en pastilla (999 px).
- **Dirección "Home creativa" (aprobada 2026-12-19, referencia visual: `docs/design/home-creative.jpg`)**: la Home se siente como un feed. Reels reales en marcos de celular, muros de video vertical, collage tipo scrapbook, stickers redondos y rotados, tipografía gigante. Más video que foto, siempre con poster y respetando reduced motion. Los marcos de celular usan radio 34 px y las tarjetas de reel 22 px (excepción al radio de 4 px). Texto blanco sobre video o foto siempre con degradado inferior `ink` para contraste.

### 3.4 Voz

Segura, cálida, directa, con un toque juguetón. Frases cortas. Primera persona ("I"). Sin jerga corporativa.

---

## 4. Stack tecnológico (versiones fijadas)

Versiones verificadas el 2026-12-18 en `https://registry.npmjs.org/-/package/<name>/dist-tags` (tag `latest`) salvo donde se indica. **Fijar exactas (sin `^`).**

| Capa | Elección | Versión | Por qué |
|---|---|---|---|
| Runtime | Node.js LTS | `24.x` (24.24.0, `nodejs.org/dist/index.json`) | LTS soportado por Vercel; Next 16 pide `>=20.9.0` |
| Gestor de paquetes | pnpm | `12.30.1` | Rápido, lockfile estricto |
| Framework | Next.js (App Router) | `16.5.3` | SSR/ISR, imágenes optimizadas, Server Actions, deploy nativo en Vercel |
| UI | React / React DOM | `19.3.1` | Requerido por Next 16 (`^19.0.0`) |
| Lenguaje | TypeScript | `6.0.3` | Última línea 6.x estable. **No usar 7.x** (port nativo, compatibilidad con tooling de Next sin validar) |
| Estilos | Tailwind CSS + `@tailwindcss/postcss` | `4.3.5` / `4.3.5` | Tokens en CSS (`@theme`), cero runtime |
| Movimiento | motion | `15.0.3` | Reveals y transiciones con soporte de reduced-motion |
| i18n | next-intl | `4.17.4` | Peer `next ^16`; routing por idioma, mensajes tipados |
| BD, auth, storage | Supabase: `@supabase/supabase-js` + `@supabase/ssr` | `2.120.1` / `0.12.7` | Una sola plataforma: Postgres + RLS + Auth del admin + Storage de medios |
| CLI Supabase (dev) | supabase | `3.7.0` | Migraciones y tipos generados |
| Email | resend + `@react-email/components` | `6.49.0` / `1.0.12` | Notificación a Sofia y auto-respuesta al remitente |
| Agenda | Cal.com embed: `@calcom/embed-react` | `1.5.3` | Popup de agenda sin salir del sitio; peer React ^19 |
| Formularios | react-hook-form + zod | `7.93.0` / `4.6.7` | Validación compartida cliente/servidor |
| Drag & drop (admin) | `@dnd-kit/core` + `@dnd-kit/sortable` | `latest` del día de instalación, ver nota* / `10.0.0` | Reordenar proyectos y medios |
| Utilidades | clsx / server-only | `2.1.1` / `0.0.1` | Clases condicionales; blindar módulos de servidor |
| Analítica | `@vercel/analytics` | `2.0.1` | Pageviews + eventos de conversión, sin cookies |
| Tests unitarios | vitest | `5.1.2` | Validaciones, utilidades, acciones |
| Tests E2E | `@playwright/test` | `1.66.1` | Flujos: idioma, filtro, contacto, login admin |
| Lint | eslint + eslint-config-next | `10.17.0` / `16.5.3` | Reglas oficiales de Next |
| Tipos | `@types/node` / `@types/react` | `26.6.12` / `19.3.4` | — |
| Hosting | Vercel | servicio | Deploy por push, previews por PR, dominio `sofmeva.com` |
| Repositorio | GitHub | servicio | Código del sitio |

\* `@dnd-kit/core`: antes de instalar, consultar `https://registry.npmjs.org/-/package/@dnd-kit/core/dist-tags` y fijar el `latest` que acepte `@dnd-kit/sortable@10.0.0` como par. No asumir versión de memoria.

**Descartado a propósito:** ORM (supabase-js + tipos generados basta), Clerk (Supabase Auth cubre un solo admin), CMS headless (el admin propio es el CMS), Cloudinary/Mux (Supabase Storage + embeds de YouTube/TikTok alcanzan para v1).

---

## 5. Arquitectura

```
Visitante ──► Vercel Edge/CDN ──► Next.js 16 (App Router)
                                   ├─ app/[locale]/…   páginas públicas (Server Components, ISR 1 h)
                                   ├─ app/admin/…      panel privado (dinámico, sin caché)
                                   ├─ Server Actions   contacto, CRUD admin, subida de medios
                                   └─ proxy.ts         next-intl (idioma) + refresco de sesión Supabase en /admin
                                          │
              ┌───────────────────────────┼────────────────────────────┐
              ▼                           ▼                            ▼
      Supabase Postgres            Supabase Storage                Resend
      (contenido, mensajes,        bucket `media` (público          (email a Sofia +
       RLS)                         lectura, escritura admin)        auto-respuesta)
              ▲
      Supabase Auth (1 usuario admin, registro deshabilitado)

Cliente ──► Cal.com (popup embebido) · wa.me · sms: · mailto:
```

**Decisiones clave:**

1. **Lectura pública** con cliente Supabase anónimo + RLS (solo filas `published = true`). Páginas públicas con `export const revalidate = 3600`.
2. **Escritura** solo vía Server Actions dentro de `/admin`, con el cliente SSR autenticado. RLS exige `is_admin()`. La `SUPABASE_SERVICE_ROLE_KEY` se usa **únicamente** en la acción de contacto (insert de mensajes de visitantes) y nunca llega al navegador (`import 'server-only'`).
3. **Publicar cambios al instante:** cada acción del admin termina con `revalidatePath('/', 'layout')` → el sitio público se regenera en la siguiente visita.
4. **Medios:** imágenes y videos cortos (loops ≤ 15 MB, MP4 H.264 sin audio) en Supabase Storage; piezas largas como embeds de YouTube/TikTok guardados por URL. Imágenes servidas con `next/image` (`remotePatterns` al host de Supabase).
5. **Admin fuera del árbol `[locale]`**: `/admin` no se traduce ni se indexa.

### 5.1 Estructura de carpetas

```
sofmeva/
├─ app/
│  ├─ [locale]/
│  │  ├─ layout.tsx            # <html lang>, fuentes, header, footer, Analytics
│  │  ├─ page.tsx              # Home one-page
│  │  ├─ work/page.tsx         # Grid filtrable
│  │  ├─ work/[slug]/page.tsx  # Caso de estudio
│  │  └─ not-found.tsx
│  ├─ admin/
│  │  ├─ login/page.tsx
│  │  ├─ (protected)/layout.tsx      # verifica sesión + is_admin, si no → /admin/login
│  │  ├─ (protected)/page.tsx        # Dashboard
│  │  ├─ (protected)/projects/…      # lista, new, [id]
│  │  ├─ (protected)/messages/…      # bandeja
│  │  ├─ (protected)/services/page.tsx
│  │  ├─ (protected)/stats/page.tsx
│  │  ├─ (protected)/testimonials/page.tsx
│  │  ├─ (protected)/logos/page.tsx
│  │  ├─ (protected)/categories/page.tsx
│  │  └─ (protected)/settings/page.tsx
│  ├─ sitemap.ts
│  ├─ robots.ts
│  └─ opengraph-image.tsx
├─ components/  (ui/, sections/, work/, admin/)
├─ emails/      (NewMessage.tsx, AutoReply.tsx)
├─ i18n/        (routing.ts, request.ts, navigation.ts)
├─ messages/    (en.json, es.json)
├─ lib/
│  ├─ supabase/ (server.ts, browser.ts, admin.ts, types.ts)
│  ├─ queries.ts          # lecturas públicas
│  ├─ actions/            # contact.ts, projects.ts, media.ts, settings.ts, …
│  ├─ validation.ts       # esquemas zod
│  └─ localize.ts         # pick(row, 'title', locale)
├─ supabase/
│  ├─ migrations/0001_init.sql, 0002_creative_home.sql (paso 07b)
│  └─ seed.sql
├─ tests/ (unit/, e2e/)
├─ .github/workflows/ (ci.yml, claude-review.yml)
├─ proxy.ts
├─ next.config.ts
├─ BLUEPRINT.md
├─ AGENTS.md       # Codex (Anexo A)
└─ CLAUDE.md       # Claude revisor (Anexo C)
```

---

## 6. Esquema de base de datos

Todo el contenido bilingüe usa **columnas pares `_en` / `_es`** (más simple de editar y de tipar que JSON). Campo `_en` obligatorio; si `_es` está vacío, el sitio en español cae al inglés.

### 6.1 Tablas

| Tabla | Campos | Notas |
|---|---|---|
| `admins` | `user_id uuid PK → auth.users(id)` | Quién es admin. Una fila: Sofia |
| `site_settings` | `id smallint PK default 1 check (id = 1)`, `contact_email text not null`, `whatsapp_number text` (E.164 sin `+`, ej. `13475551234`), `sms_number text` (E.164 con `+`), `cal_link text` (ej. `sofmeva/intro-call`), `instagram_url`, `tiktok_url`, `youtube_url`, `linkedin_url text`, `resume_path text` (PDF en storage), `hero_video_path text`, `hero_poster_path text`, `about_photo_path text`, `intro_video_path text`, `intro_poster_path text` (video de 30 s de Sofia), `available_for_work boolean default true`, `available_for_projects boolean default true`, `updated_at timestamptz` | Fila única editable en Settings |
| `stats` | `id uuid PK`, `value text not null` ("7M+"), `label_en text not null`, `label_es text`, `sort_order int default 0`, `published boolean default true` | |
| `services` | `id uuid PK`, `slug text unique`, `title_en`, `title_es`, `description_en`, `description_es text`, `deliverables_en text[]`, `deliverables_es text[]`, `preview_video_path text`, `preview_poster_path text` (video que flota al pasar el mouse), `sort_order int`, `published boolean default true` | |
| `categories` | `id uuid PK`, `slug text unique`, `name_en text not null`, `name_es text`, `sort_order int` | Filtros de `/work` |
| `projects` | `id uuid PK`, `slug text unique not null`, `title_en text not null`, `title_es text`, `client text`, `category_id uuid → categories(id) on delete set null`, `year smallint`, `platforms text[]` (`tiktok`,`youtube`,`instagram`,`print`,`web`), `role_en`, `role_es text`, `summary_en text not null`, `summary_es text`, `challenge_en`, `challenge_es`, `approach_en`, `approach_es`, `results_en`, `results_es text`, `metrics jsonb default '[]'` (`[{value:"2.3M", label_en:"views", label_es:"vistas"}]`), `tools text[]`, `cover_image_path text not null`, `cover_video_path text`, `cover_aspect text default '4:5' check in ('9:16','4:5','1:1','16:9')`, `featured boolean default false`, `published boolean default false`, `sort_order int default 0`, `seo_description_en`, `seo_description_es text`, `created_at`, `updated_at timestamptz` | `featured` → aparece en Home (máx. 6) |
| `project_media` | `id uuid PK`, `project_id uuid → projects(id) on delete cascade`, `kind text check in ('image','video','embed')`, `storage_path text`, `embed_url text`, `poster_path text`, `aspect text`, `alt_en`, `alt_es`, `caption_en`, `caption_es text`, `sort_order int` | `check`: `image/video` requieren `storage_path`; `embed` requiere `embed_url` |
| `testimonials` | `id uuid PK`, `quote_en text not null`, `quote_es text`, `author_name text not null`, `author_role text`, `company text`, `avatar_path text`, `is_placeholder boolean default false`, `published boolean default true`, `sort_order int` | |
| `brand_logos` | `id uuid PK`, `name text not null`, `logo_path text not null`, `url text`, `is_placeholder boolean default false`, `published boolean default true`, `sort_order int` | |
| `reels` | `id uuid PK`, `video_path text not null`, `poster_path text not null`, `platform text not null check in ('tiktok','instagram','youtube')`, `views text` ("2.3M"), `caption_en text`, `caption_es text`, `post_url text`, `in_hero boolean default false`, `is_placeholder boolean default false`, `published boolean default true`, `sort_order int default 0` | Videos verticales 9:16 del hero y del muro de reels |
| `about_photos` | `id uuid PK`, `image_path text not null`, `caption_en text`, `caption_es text`, `alt_en text`, `alt_es text`, `is_placeholder boolean default false`, `published boolean default true`, `sort_order int default 0` | Polaroids del About (máx. 3 en la Home) |
| `messages` | `id uuid PK`, `name text not null`, `email text not null`, `company text`, `inquiry_type text check in ('project','job','other')`, `services text[]`, `message text not null`, `locale text check in ('en','es')`, `status text default 'new' check in ('new','read','replied','archived')`, `email_sent boolean default false`, `ip_hash text`, `created_at timestamptz default now()` | Bandeja del admin |

Índices: `reels(published, sort_order)`, `about_photos(published, sort_order)`, `projects(published, featured, sort_order)`, `projects(category_id)`, `project_media(project_id, sort_order)`, `messages(status, created_at desc)`, `messages(ip_hash, created_at)`.
Trigger `set_updated_at()` en `projects` y `site_settings`.

### 6.2 Seguridad (RLS)

```sql
create function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
```

| Tabla | `select` anónimo | `insert/update/delete` |
|---|---|---|
| `projects`, `services`, `stats`, `testimonials`, `brand_logos`, `reels`, `about_photos` | `published = true` | `is_admin()` |
| `project_media` | si su proyecto está publicado | `is_admin()` |
| `categories`, `site_settings` | `true` | `is_admin()` (settings: solo `update`) |
| `messages` | **ninguno** | `select/update/delete`: `is_admin()`; `insert`: solo service role (acción de contacto) |
| `admins` | ninguno | ninguno (se llena por SQL una vez) |

Admin también puede `select` todas las filas (incluidas no publicadas) vía política `is_admin()`.

### 6.3 Storage

Bucket **`media`** público (lectura). Políticas de `storage.objects`: `insert/update/delete` solo `is_admin()`. Carpetas: `projects/<project_id>/…`, `site/…` (hero, retrato, CV), `testimonials/…`, `logos/…`. Límite por archivo en el bucket: 50 MB; tipos permitidos: `image/jpeg, image/png, image/webp, image/avif, image/svg+xml, video/mp4, application/pdf`.

### 6.4 Seed

`supabase/seed.sql` inserta: `site_settings` con valores de ejemplo, los 5 servicios con el copy de la sección 9, stats (`7M+ views`, `1.1M+ likes`, `5 services`, `2 languages`), 4 categorías (`social-media`, `content-creation`, `graphic-design`, `photography`), 3 testimonios y 6 logos con `is_placeholder = true`, y 3 proyectos de ejemplo `published = false`. El paso 07b añade a `seed.sql` 6 reels (3 con `in_hero = true`) y 3 fotos de About con `is_placeholder = true` y `published = true`, apuntando a placeholders locales de `public/placeholders/`.

---

## 7. Rutas y mapa del sitio

`localePrefix: 'as-needed'` → inglés sin prefijo, español con `/es`.

| Ruta EN | Ruta ES | Tipo | Render | Contenido |
|---|---|---|---|---|
| `/` | `/es` | Pública | ISR 1 h | Home one-page |
| `/work` | `/es/work` | Pública | ISR 1 h | Grid filtrable (`?category=<slug>`) |
| `/work/[slug]` | `/es/work/[slug]` | Pública | ISR 1 h + `generateStaticParams` | Caso de estudio |
| `/admin/login` | — | Privada | Dinámica | Login email + contraseña |
| `/admin/*` | — | Privada | Dinámica | Panel (sección 11) |
| `/sitemap.xml`, `/robots.txt` | — | Sistema | — | Con `alternates` hreflang |

Anclas del Home: `#about`, `#services`, `#work`, `#testimonials`, `#contact`.
Redirecciones: `www.sofmeva.com → sofmeva.com` (301, en Vercel). Slug inexistente → `notFound()`.

---

## 8. Secciones de cada página

### 8.1 Home (`/`)

El orden y el contenido de las secciones los fija esta tabla; `docs/design/home-creative.jpg` solo fija el estilo visual (su orden de secciones no aplica).

| # | Sección | Contenido | Fondo |
|---|---|---|---|
| 1 | **Header** | Logo-wordmark "Sofia Mendivil", nav (Work, Services, About, Contact), selector EN/ES, botón "Book a call" | Transparente sobre hero → crema al hacer scroll |
| 2 | **Hero** | Titular gigante, subtítulo, 2 CTAs (Book a call / See my work) a la izquierda; a la derecha `PhoneStack`: hasta 3 reels (`in_hero`) en marcos de celular rotados (−8°, 0°, +7°) con badge de plataforma, `@sofmeva` y caption; sticker redondo "7M+ views" y sticker magenta "EN · ES" (texto `white` en negrita: crema sobre magenta no pasa AA en texto pequeño); botón pausa/play. Si no hay reels publicados: un solo `PhoneFrame` central con `hero_video_path`/`hero_poster_path` (o `/placeholders/hero-loop.mp4` y `/placeholders/hero-poster.jpg`). Móvil: solo el celular central bajo el titular | Ink |
| 3 | **Marquee** | Servicios en mayúsculas desplazándose; banda rotada −1.5° con borde ink y separadores ✦/& en Instrument Serif italic `magenta-deep` | Lima |
| 3b | **Reels wall** | Titular "Made for the *feed*." + subtítulo; fila horizontal desplazable (scroll-snap, arrastre/teclado) de reels 9:16 en autoplay en viewport, alternando desfase vertical en desktop; cada uno con badge de plataforma y vistas grandes; link al post original si hay `post_url`. Se oculta si no hay reels | Crema |
| 4 | **Logos** | Tira de logos de marcas (placeholders hasta que lleguen) | Crema |
| 5 | **About** | Collage scrapbook: hasta 3 `about_photos` como polaroids (si no hay ninguna, el retrato `about_photo_path` como polaroid única) (marco blanco, cinta lima/magenta, caption en serif italic, rotaciones −5°, +6°, +3°) + sticker; titular, bio, 3 bullets, chips de disponibilidad, "Download résumé" y "Watch my 30-sec intro" (abre `<dialog>` con el video con controles) si hay `intro_video_path` | Crema |
| 6 | **Stats** | 4 números gigantes en lima con contador animado sobre video de fondo (`hero_video_path` o placeholder; en Settings este campo se llama "Background video (hero fallback + stats)") con capa ink 72 %; ningún número desborda su columna | Ink + video |
| 7 | **Services** | Lista editorial de 5 filas: número serif lima, título enorme, descripción y entregables. Con puntero fino, al hover/focus la fila pasa a Instrument Serif italic lima y aparece flotando un video 9:16 rotado 6° (`preview_video_path`); nota "No fixed prices" al final | Ink |
| 8 | **Featured work** | Mosaico bento de 12 columnas (hasta 6 `featured`): número gigante 01–06, sticker lima con la primera métrica, título y categoría sobre degradado; al hover círculo magenta "Play" (texto `white` en negrita) y el video arranca en la tarjeta; botón "See all work". Móvil: una columna | Crema |
| 9 | **Testimonials** | Carrusel de una cita gigante a la vez (Instrument Serif italic), avatar, botones anterior/siguiente e indicadores; comilla decorativa enorme al fondo. Sin autoplay | Magenta, texto crema |
| 10 | **Contact** | Titular, 4 vías: Book a call (Cal.com popup), WhatsApp, SMS, Email; formulario a la derecha | Ink |
| 11 | **Footer** | Wordmark gigante, redes, email, "Based in Brooklyn, NY", © año | Ink |
| — | **Barra móvil fija** | "Book a call" + icono WhatsApp, visible < 768 px tras pasar el hero | Lima |

### 8.2 Work (`/work`)

1. Titular de página + intro de una línea.
2. Filtros en pastillas: All + categorías (estado en `?category=`, se puede compartir el link, funciona sin JS como links).
3. Grid masonry de tarjetas (respeta aspect ratio de cada portada), video en hover/viewport.
4. CTA final: "Like what you see? Let's make yours." → `/#contact`.

### 8.3 Caso de estudio (`/work/[slug]`)

1. Encabezado: categoría, título gigante, cliente, año, plataformas, rol.
2. Media principal (video de portada o imagen).
3. Fila de métricas (`metrics`) en números grandes.
4. Bloques: The challenge · The approach · The results (se omiten si están vacíos).
5. Galería de `project_media` (imágenes, videos, embeds YouTube/TikTok) con lightbox para imágenes.
6. Herramientas usadas (chips).
7. Navegación: proyecto anterior / siguiente.
8. CTA: "Want results like these?" + Book a call.

---

## 9. Copy (EN + ES)

Todo va en `messages/en.json` y `messages/es.json` excepto el contenido editable desde el admin (servicios, stats, proyectos, testimonios), cuyo texto inicial viene en el seed.

### 9.1 Navegación y global

| Clave | EN | ES |
|---|---|---|
| `nav.work` | Work | Trabajo |
| `nav.services` | Services | Servicios |
| `nav.about` | About | Sobre mí |
| `nav.contact` | Contact | Contacto |
| `cta.book` | Book a call | Agenda una llamada |
| `cta.seeWork` | See my work | Ver mi trabajo |
| `cta.seeAll` | See all work | Ver todo el trabajo |
| `cta.resume` | Download résumé | Descargar CV |
| `lang.label` | Language | Idioma |
| `skip` | Skip to content | Saltar al contenido |

### 9.2 Hero

| Clave | EN | ES |
|---|---|---|
| `hero.eyebrow` | Social media marketer & content creator · Brooklyn, NY | Social media marketer y creadora de contenido · Brooklyn, NY |
| `hero.title` | Content that *stops* the scroll. | Contenido que *detiene* el scroll. |
| `hero.subtitle` | I create branded videos, graphics and campaigns for beauty and lifestyle brands, in English and Spanish. | Creo videos de marca, gráficos y campañas para marcas de belleza y lifestyle, en inglés y en español. |
| `hero.sticker` | 7M+ views | 7M+ vistas |

### 9.3 Marquee

EN: `SOCIAL MEDIA MANAGEMENT ✦ CONTENT CREATION ✦ GRAPHIC DESIGN ✦ PHOTOGRAPHY ✦ COPYWRITING ✦`
ES: `GESTIÓN DE REDES ✦ CREACIÓN DE CONTENIDO ✦ DISEÑO GRÁFICO ✦ FOTOGRAFÍA ✦ REDACCIÓN ✦`

### 9.4 Logos

| Clave | EN | ES |
|---|---|---|
| `logos.title` | Brands I've worked with | Marcas con las que he trabajado |

### 9.5 About

| Clave | EN | ES |
|---|---|---|
| `about.eyebrow` | About me | Sobre mí |
| `about.title` | Hi, I'm Sofia. I turn brands into stories people *watch*. | Hola, soy Sofia. Convierto marcas en historias que la gente *mira*. |
| `about.body` | I'm a bilingual marketer and content creator based in Brooklyn, with roots in Mexico and Orlando. I studied Film at UCF with a minor in Mass Media, and I've created branded videos, graphics and campaign content for YouTube and TikTok that have reached more than 7 million views. I'm detail-obsessed and especially drawn to beauty and lifestyle brands. | Soy marketer bilingüe y creadora de contenido en Brooklyn, con raíces en México y Orlando. Estudié Cine en UCF con minor en Medios Masivos, y he creado videos de marca, gráficos y contenido de campaña para YouTube y TikTok que han superado los 7 millones de vistas. Soy obsesiva con los detalles y me atraen especialmente las marcas de belleza y lifestyle. |
| `about.point1` | Film degree, University of Central Florida | Licenciatura en Cine, University of Central Florida |
| `about.point2` | Fluent in English and Spanish | Inglés y español fluidos |
| `about.point3` | Strategy, shooting, editing and design under one roof | Estrategia, grabación, edición y diseño en un solo lugar |
| `about.availProjects` | Available for freelance projects | Disponible para proyectos freelance |
| `about.availJobs` | Open to team roles | Abierta a puestos en equipo |

### 9.6 Stats (seed, editables)

| value | label_en | label_es |
|---|---|---|
| 7M+ | views generated | vistas generadas |
| 1.1M+ | likes earned | likes obtenidos |
| 5 | creative services | servicios creativos |
| 2 | languages, one voice | idiomas, una sola voz |

`stats.title` EN: *Numbers that speak.* · ES: *Números que hablan.*

### 9.7 Services (seed, editables)

`services.title` EN: What I do · ES: Lo que hago
`services.note` EN: Every project is custom. Let's talk and I'll send you a quote. · ES: Cada proyecto es distinto. Hablemos y te envío una cotización.

| # | title_en / title_es | description_en | description_es | deliverables_en / deliverables_es |
|---|---|---|---|---|
| 01 | Social Media Marketing & Management / Marketing y gestión de redes | Strategy, content calendars and community management that keep your brand consistent and growing. | Estrategia, calendarios de contenido y gestión de comunidad para que tu marca crezca con constancia. | Content strategy, Monthly calendar, Community management, Monthly report / Estrategia de contenido, Calendario mensual, Gestión de comunidad, Reporte mensual |
| 02 | Content Creation / Creación de contenido | Short-form video for TikTok, Reels and YouTube, from concept and script to shoot and edit. | Video corto para TikTok, Reels y YouTube, del concepto y guion a la grabación y edición. | Concepts & scripts, Filming, Editing, UGC-style videos / Conceptos y guiones, Grabación, Edición, Videos estilo UGC |
| 03 | Graphic Design / Diseño gráfico | Scroll-stopping graphics, carousels and campaign assets that look like your brand. | Gráficos, carruseles y piezas de campaña que detienen el scroll y se ven como tu marca. | Social graphics, Carousels, Campaign assets, Brand templates / Gráficos para redes, Carruseles, Piezas de campaña, Plantillas de marca |
| 04 | Photography / Fotografía | Product, lifestyle and portrait photography with an editorial eye. | Fotografía de producto, lifestyle y retrato con mirada editorial. | Product shoots, Lifestyle sessions, Retouching / Sesiones de producto, Sesiones lifestyle, Retoque |
| 05 | Writing / Redacción | Captions, scripts and copy in English and Spanish that sound human and sell. | Captions, guiones y textos en inglés y español que suenan humanos y venden. | Captions, Video scripts, Campaign copy, Translation & transcreation / Captions, Guiones de video, Copy de campaña, Traducción y transcreación |

### 9.7b Home creativa (paso 07b)

`services.title` ("What I do") se mantiene como eyebrow; `services.heading` es el titular nuevo.

| Clave | EN | ES |
|---|---|---|
| `services.heading` | Five ways I can *help you grow*. | Cinco formas de *ayudarte a crecer*. |
| `reels.title` | Made for the *feed*. | Hecho para el *feed*. |
| `reels.subtitle` | Short-form videos that brands actually post, and people actually watch. | Videos cortos que las marcas sí publican y la gente sí ve. |
| `reels.views` | views | vistas |
| `reels.regionLabel` | Reels, scroll sideways | Reels, desliza de lado |
| `reels.openPost` | Watch on {platform} | Ver en {platform} |
| `hero.handle` | @sofmeva | @sofmeva |
| `hero.languages` | EN · ES | EN · ES |
| `about.introCta` | Watch my 30-sec intro | Mira mi intro de 30 s |
| `about.introTitle` | Sofia's intro | Intro de Sofia |
| `about.close` | Close | Cerrar |
| `about.origin` | MX → NYC | MX → NYC |
| `work.play` | Play | Play |
| `testimonials.prev` | Previous testimonial | Testimonio anterior |
| `testimonials.next` | Next testimonial | Siguiente testimonio |
| `testimonials.goTo` | Show testimonial {n} | Ver testimonio {n} |

### 9.8 Featured work y /work

| Clave | EN | ES |
|---|---|---|
| `work.eyebrow` | Selected work | Trabajo seleccionado |
| `work.title` | Work that gets *watched*. | Trabajo que se *ve*. |
| `work.pageTitle` | All work | Todo el trabajo |
| `work.pageIntro` | Videos, campaigns, graphics and photos for brands and creators. | Videos, campañas, gráficos y fotos para marcas y creadores. |
| `work.filterAll` | All | Todo |
| `work.empty` | Nothing here yet. Check back soon. | Aún no hay nada aquí. Vuelve pronto. |
| `work.endCta` | Like what you see? Let's make yours. | ¿Te gusta lo que ves? Hagamos el tuyo. |

### 9.9 Caso de estudio

| Clave | EN | ES |
|---|---|---|
| `case.client` | Client | Cliente |
| `case.year` | Year | Año |
| `case.role` | My role | Mi rol |
| `case.platforms` | Platforms | Plataformas |
| `case.challenge` | The challenge | El reto |
| `case.approach` | The approach | La estrategia |
| `case.results` | The results | Los resultados |
| `case.tools` | Tools | Herramientas |
| `case.prev` | Previous project | Proyecto anterior |
| `case.next` | Next project | Siguiente proyecto |
| `case.back` | Back to all work | Volver a todo el trabajo |
| `case.cta` | Want results like these? | ¿Quieres resultados así? |

### 9.10 Testimonials

| Clave | EN | ES |
|---|---|---|
| `testimonials.title` | Kind words | Lo que dicen |

Placeholders del seed (`is_placeholder = true`, se reemplazan desde el admin):
1. EN: "Sofia understood our brand from day one. Her videos outperformed everything we'd posted before." / ES: "Sofia entendió nuestra marca desde el primer día. Sus videos superaron todo lo que habíamos publicado antes." — *Client Name, Marketing Lead, Brand*
2. EN: "Fast, creative and incredibly detail-oriented. A dream to work with." / ES: "Rápida, creativa e increíblemente detallista. Un sueño trabajar con ella." — *Client Name, Founder, Brand*
3. EN: "She brought ideas we never would have thought of, in two languages." / ES: "Trajo ideas que nunca se nos habrían ocurrido, en dos idiomas." — *Client Name, Creator*

### 9.11 Contact

| Clave | EN | ES |
|---|---|---|
| `contact.eyebrow` | Let's work together | Trabajemos juntos |
| `contact.title` | Got a project, or a role on your team? | ¿Tienes un proyecto o un puesto en tu equipo? |
| `contact.subtitle` | Pick the way that's easiest for you. I reply within 24 hours. | Elige la vía que te sea más fácil. Respondo en menos de 24 horas. |
| `contact.book` | Book a 20-min intro call | Agenda una llamada de 20 min |
| `contact.whatsapp` | Message me on WhatsApp | Escríbeme por WhatsApp |
| `contact.sms` | Send a text | Envíame un SMS |
| `contact.email` | Email me | Escríbeme un email |
| `contact.waPrefill` | Hi Sofia! I found you on sofmeva.com and I'd love to talk about… | ¡Hola Sofia! Te encontré en sofmeva.com y me encantaría hablar sobre… |
| `form.name` | Your name | Tu nombre |
| `form.email` | Email | Email |
| `form.company` | Company or brand (optional) | Empresa o marca (opcional) |
| `form.type` | I'm reaching out about… | Te escribo por… |
| `form.type.project` | A project | Un proyecto |
| `form.type.job` | A job opportunity | Una oferta de trabajo |
| `form.type.other` | Something else | Otra cosa |
| `form.services` | Services you're interested in | Servicios que te interesan |
| `form.message` | Tell me about it | Cuéntame |
| `form.submit` | Send message | Enviar mensaje |
| `form.sending` | Sending… | Enviando… |
| `form.success` | Thank you! Your message is in. I'll get back to you within 24 hours. | ¡Gracias! Recibí tu mensaje. Te respondo en menos de 24 horas. |
| `form.error` | Something went wrong. Please try again or email me directly. | Algo salió mal. Inténtalo de nuevo o escríbeme directamente. |
| `form.rateLimited` | Too many messages in a short time. Please try again in a few minutes. | Demasiados mensajes en poco tiempo. Inténtalo de nuevo en unos minutos. |
| `form.err.required` | This field is required. | Este campo es obligatorio. |
| `form.err.email` | Enter a valid email. | Escribe un email válido. |
| `form.err.short` | Please write at least 20 characters. | Escribe al menos 20 caracteres. |

### 9.12 Footer y 404

| Clave | EN | ES |
|---|---|---|
| `footer.tagline` | Content that stops the scroll. | Contenido que detiene el scroll. |
| `footer.location` | Based in Brooklyn, NY. Working worldwide. | Desde Brooklyn, NY. Trabajo con todo el mundo. |
| `footer.rights` | © {year} Sofia Mendivil. All rights reserved. | © {year} Sofia Mendivil. Todos los derechos reservados. |
| `notFound.title` | This page went off-script. | Esta página se salió del guion. |
| `notFound.cta` | Back home | Volver al inicio |

### 9.13 Emails (Resend)

**A Sofia** (siempre en inglés): asunto `New {type} inquiry from {name}` · cuerpo: nombre, email (reply-to), empresa, tipo, servicios, mensaje, idioma, link `https://sofmeva.com/admin/messages/{id}`.

**Auto-respuesta** (en el idioma del remitente):
- EN — asunto: `Got it, {name}! 💌` · cuerpo: "Thanks for reaching out. I've received your message and I'll reply within 24 hours. If you'd rather talk sooner, you can book a call here: {calUrl}. — Sofia"
- ES — asunto: `¡Recibido, {name}! 💌` · cuerpo: "Gracias por escribirme. Recibí tu mensaje y te respondo en menos de 24 horas. Si prefieres hablar antes, agenda una llamada aquí: {calUrl}. — Sofia"

### 9.14 Metadatos SEO

| Página | title EN | title ES | description EN | description ES |
|---|---|---|---|---|
| Home | Sofia Mendivil · Social Media Marketer & Content Creator | Sofia Mendivil · Social Media Marketer y Creadora de Contenido | Bilingual content creator in Brooklyn. Branded videos, graphics and campaigns for beauty and lifestyle brands. 7M+ views. | Creadora de contenido bilingüe en Brooklyn. Videos de marca, gráficos y campañas para marcas de belleza y lifestyle. 7M+ vistas. |
| Work | Work · Sofia Mendivil | Trabajo · Sofia Mendivil | Selected videos, campaigns, graphics and photography. | Videos, campañas, gráficos y fotografía seleccionados. |
| Caso | `{title} · Sofia Mendivil` | `{title_es} · Sofia Mendivil` | `seo_description_en` o `summary_en` | `seo_description_es` o `summary_es` |

---

## 10. Componentes

### 10.1 UI base (`components/ui/`)

| Componente | Props / comportamiento |
|---|---|
| `Button` | `variant: 'primary' \| 'secondary' \| 'ghost'`, `size`, `asChild` para links; foco visible 3 px lima/ink |
| `Sticker` | Texto corto, rotación configurable, fondo lima |
| `Chip` | Pastilla para filtros/herramientas; estado `active` |
| `Marquee` | `items: string[]`, velocidad; se detiene con reduced-motion y en hover |
| `SmartVideo` | `src`, `poster`, `aspect`; `muted playsInline loop`, reproduce al entrar en viewport (IntersectionObserver), pausa al salir; con reduced-motion muestra solo poster |
| `Embed` | Detecta YouTube/TikTok por URL y renderiza iframe con `loading="lazy"` y título accesible; carga diferida con fachada (poster + botón play) |
| `Reveal` | Envoltura `motion` para fade/translate al entrar en viewport |
| `Counter` | Anima números (parsea "7M+" → 0 a 7 + "M+") |
| `LanguageSwitcher` | Cambia EN/ES conservando la ruta actual (next-intl `usePathname`/`useRouter`) |
| `Lightbox` | Imagen a pantalla completa, cierre con Esc, foco atrapado |
| `PhoneFrame` | Marco de celular 9:16 (radio 34 px, borde ink 6 px, sombra) que envuelve un `SmartVideo` con badge de plataforma y overlay de handle/caption |
| `VideoDialog` | `<dialog>` nativo con video con controles, cierre con Esc y botón, devuelve el foco al disparador |

### 10.2 Secciones (`components/sections/`)

`SiteHeader`, `MobileCtaBar`, `Hero` (con `PhoneStack`), `ServicesMarquee`, `ReelsWall`, `LogoStrip`, `About` (con `PhotoCollage`), `StatsBand`, `ServicesList` (reemplaza a `ServicesGrid`), `FeaturedWork` (bento), `Testimonials` (carrusel), `ContactSection`, `ContactForm` (client), `ContactChannels`, `CalButton` (client, `@calcom/embed-react` en modo popup, namespace `intro`, tema claro con `brandColor` magenta), `SiteFooter`.

### 10.3 Trabajo (`components/work/`)

`ProjectCard` (portada, video hover, título, categoría), `WorkGrid` (masonry CSS columns), `CategoryFilter` (links con `?category=`), `CaseHeader`, `MetricsRow`, `CaseBlocks`, `MediaGallery`, `ProjectPager`.

### 10.4 Admin (`components/admin/`)

`AdminShell` (sidebar + topbar), `DataTable`, `SortableList` (dnd-kit), `BilingualField` (pestañas EN | ES para cada texto, indicador si falta ES), `MediaUploader` (subida directa a Storage con progreso, valida tipo y tamaño), `ImagePreview`, `PublishToggle`, `ConfirmDialog`, `MessageCard`, `StatusBadge`, `Toast`.

---

## 11. Panel de administración (`/admin`)

**UI en inglés** (supuesto B3). Acceso: Supabase Auth email + contraseña. Registro público **deshabilitado** en el dashboard de Supabase. Sesión vía cookies con `@supabase/ssr`; `proxy.ts` refresca la sesión en `/admin/*`; `(protected)/layout.tsx` verifica `getUser()` + `is_admin()` y redirige a `/admin/login` si falla. "Forgot password" usa el flujo de reset de Supabase hacia `/admin/login?reset=1`.

| Pantalla | Qué hace Sofia |
|---|---|
| **Dashboard** | Ve: mensajes nuevos (conteo + últimos 5), proyectos publicados/borradores, link "View site" |
| **Projects** | Lista con portada, estado y `featured`; arrastrar para ordenar; crear, editar, duplicar, eliminar (con confirmación) |
| **Project editor** | Campos bilingües (título, rol, resumen, reto, estrategia, resultados, SEO), cliente, categoría, año, plataformas, herramientas, métricas (lista editable), portada (imagen obligatoria + video opcional + aspect), galería (subir imágenes/videos, pegar URL de YouTube/TikTok, reordenar, alt bilingüe), toggles `featured` y `published`, slug autogenerado editable, botón "Preview" que abre `/work/[slug]` |
| **Messages** | Bandeja con filtros (`new`, `read`, `replied`, `archived`) y tipo; al abrir se marca `read`; botones "Reply by email" (`mailto:` con asunto), "Mark replied", "Archive", "Delete" |
| **Services** | Editar los 5 servicios, entregables, video de preview (hover), orden, publicar/ocultar |
| **Stats** | Editar valor y etiquetas, orden |
| **Testimonials** | CRUD; aviso visible en los que siguen siendo placeholder |
| **Logos** | Subir logos (SVG/PNG), orden, publicar; aviso de placeholders |
| **Categories** | CRUD de categorías del filtro |
| **Reels** | Subir video + poster, plataforma, vistas, caption bilingüe, link al post, marcar "en el hero" (máx. 3), ordenar, publicar; aviso de placeholders |
| **About photos** | Subir fotos del collage, caption y alt bilingües, ordenar (máx. 3 se muestran), publicar |
| **Settings** | Email de contacto, WhatsApp, SMS, link de Cal.com, redes, CV (PDF), video de fondo (respaldo del hero + Stats) y poster, foto de about (respaldo del collage), video intro de 30 s y su poster, toggles de disponibilidad |

Toda acción: valida con zod → escribe con el cliente autenticado (RLS) → `revalidatePath('/', 'layout')` → toast de confirmación. Errores visibles en el campo correspondiente.

---

## 12. Integraciones

### 12.1 Supabase
- Proyecto en región `us-east-1` (cerca de NY).
- Clientes: `lib/supabase/server.ts` (SSR, cookies), `browser.ts` (solo admin, para subidas), `admin.ts` (service role, `server-only`, solo contacto).
- Tipos: `pnpm supabase gen types typescript --project-id $SUPABASE_PROJECT_ID > lib/supabase/types.ts`.
- Auth → URL Configuration: Site URL `https://sofmeva.com`; Redirect URLs `https://sofmeva.com/admin/**`, `http://localhost:3000/admin/**`, `https://*-<vercel-team>.vercel.app/admin/**`.

### 12.2 Formulario de contacto + Resend
Flujo de `lib/actions/contact.ts`:
1. Valida con zod (`name` 2–80, `email`, `company` ≤ 120, `inquiry_type`, `services` ⊆ slugs, `message` 20–5000, `locale`).
2. **Anti-spam sin cuentas extra:** campo honeypot oculto `website` (si viene lleno → responde éxito falso y no guarda) + trampa de tiempo (rechaza si se envió < 3 s después de renderizar; timestamp firmado en campo oculto con HMAC usando `CONTACT_FORM_SECRET`).
3. **Rate limit:** `ip_hash = sha256(ip + CONTACT_FORM_SECRET)`; si hay ≥ 3 mensajes del mismo `ip_hash` en 10 min → `rateLimited`.
4. Inserta en `messages` con service role.
5. Envía con Resend: notificación a `site_settings.contact_email` con `replyTo` = email del remitente, y auto-respuesta al remitente en su idioma. Remitente: `Sofia Mendivil <hello@sofmeva.com>`.
6. Si Resend responde OK → `email_sent = true`. Si falla, el mensaje **queda guardado** igual y el usuario ve éxito (Sofia lo verá en el admin).
- Dominio `sofmeva.com` verificado en Resend (registros SPF/DKIM en el DNS).

### 12.3 Cal.com
- Sofia crea un evento "Intro call" de 20 min (Google Meet o Zoom) y pega su link (`usuario/intro-call`) en Settings.
- `CalButton` usa `@calcom/embed-react` en modo popup (`data-cal-link`), con `getCalApi({ namespace: 'intro' })` y `ui({ theme: 'light', cssVarsPerTheme: { light: { 'cal-brand': '#E6007E' } } })`.
- Si `cal_link` está vacío, el botón hace scroll a `#contact`.

### 12.4 WhatsApp, SMS, email
- WhatsApp: `https://wa.me/{whatsapp_number}?text={encodeURIComponent(t('contact.waPrefill'))}` en pestaña nueva.
- SMS: `sms:{sms_number}` (iOS y Android abren la app de mensajes). En desktop se muestra igual.
- Email: `mailto:{contact_email}?subject=Hello%20Sofia`.
- Cada clic registra un evento de Vercel Analytics: `cta_book`, `cta_whatsapp`, `cta_sms`, `cta_email`, `form_submit`, `resume_download`.

### 12.5 Vercel Analytics
`<Analytics />` en el layout público. Eventos con `track()` desde los componentes cliente.

---

## 13. Internacionalización (i18n)

- `i18n/routing.ts`: `defineRouting({ locales: ['en','es'], defaultLocale: 'en', localePrefix: 'as-needed', localeDetection: false })`. **Detección automática apagada**: inglés siempre por defecto; el visitante cambia con el selector (preferencia guardada por next-intl en cookie `NEXT_LOCALE`).
- `proxy.ts`: `createMiddleware(routing)` de next-intl para todo excepto `/admin`, `/api`, `/_next`, `/_vercel` y archivos con extensión; para `/admin` ejecuta el refresco de sesión de Supabase.
- `i18n/request.ts`: carga `messages/{locale}.json`.
- `app/[locale]/layout.tsx`: `setRequestLocale(locale)`, `generateStaticParams` → `[{locale:'en'},{locale:'es'}]`, `<html lang={locale}>`.
- Contenido de BD: helper `pick(row, field, locale)` → `row[field_es] || row[field_en]`.
- Slugs de proyectos **iguales en ambos idiomas** (`/work/glow-campaign` y `/es/work/glow-campaign`).
- Formato de números/fechas con `useFormatter` de next-intl.
- Test de paridad: `en.json` y `es.json` deben tener exactamente las mismas claves (test unitario).

---

## 14. SEO, rendimiento y accesibilidad

**SEO**
- `generateMetadata` por página con textos de la sección 9.14, `alternates.languages` (`en`, `es`, `x-default` → EN) y `canonical`.
- `app/sitemap.ts`: Home, Work y cada proyecto publicado, en ambos idiomas con `alternates`.
- `app/robots.ts`: permite todo, `Disallow: /admin`, link al sitemap. Además `robots: { index: false }` en el layout de admin.
- Open Graph: `opengraph-image.tsx` (1200×630) con fondo ink, nombre en Instrument Serif y sticker lima; en casos usa la portada del proyecto.
- JSON-LD en Home: `Person` (name, jobTitle, address Brooklyn NY, sameAs redes) + `ProfessionalService`.
- Títulos únicos, un solo `h1` por página.

**Rendimiento (metas en móvil, Lighthouse):** Performance ≥ 85, LCP < 2.5 s, CLS < 0.1.
- Video del hero ≤ 6 MB, 720p, sin audio, `preload="metadata"`, poster como imagen LCP con `priority`.
- `next/image` con `sizes` correctos y AVIF/WebP.
- Embeds de YouTube/TikTok con fachada (no cargan iframe hasta clic).
- Fuentes con `next/font` (`display: swap`, subset `latin` + `latin-ext` para acentos).

**Accesibilidad (WCAG 2.2 AA):** Lighthouse Accessibility ≥ 95; contraste según reglas de la sección 3.1; link "Skip to content"; foco visible; navegación por teclado completa (menú, filtros, lightbox, formulario, admin); `alt` obligatorio en imágenes del admin; videos decorativos con `aria-hidden` y controles de pausa en el hero; labels reales en formularios y errores anunciados con `aria-live`.

---

## 15. Despliegue y entorno

### 15.1 Variables de entorno

| Variable | Dónde | Uso |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Vercel + `.env.local` | `https://sofmeva.com` (local: `http://localhost:3000`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Vercel + local | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Vercel + local | Clave pública (lectura con RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | Vercel (solo server) + local | Insert de mensajes. **Nunca** con prefijo `NEXT_PUBLIC_` |
| `SUPABASE_PROJECT_ID` | local | Generar tipos |
| `RESEND_API_KEY` | Vercel + local | Envío de emails |
| `RESEND_FROM` | Vercel + local | `Sofia Mendivil <hello@sofmeva.com>` |
| `CONTACT_FORM_SECRET` | Vercel + local | HMAC de la trampa de tiempo y hash de IP (32+ bytes aleatorios) |

`.env.example` con todas las claves vacías va en el repo; `.env.local` en `.gitignore`.

### 15.2 Pasos de despliegue

1. Repo del sitio: **`https://github.com/MendivilR/sofmeva`** (ya creado). Rama por defecto `main`, protegida: merge solo por PR con CI en verde y revisión de Claude aprobada (15.4).
2. Supabase: crear proyecto → `pnpm supabase link` → `pnpm supabase db push` → `seed.sql` → crear usuario de Sofia en Auth → `insert into admins (user_id) values ('<uuid>')`.
3. Vercel: importar repo, framework Next.js, Node 24.x, cargar variables de entorno (Production + Preview).
4. Dominio: agregar `sofmeva.com` y `www.sofmeva.com` en Vercel; configurar DNS según indique Vercel; redirigir `www` → apex.
5. Resend: agregar dominio `sofmeva.com`, cargar registros DNS, esperar verificación.
6. Cal.com: crear evento y pegar link en Settings del admin.
7. Previews automáticas por PR; producción al hacer merge a `main`.

### 15.3 CI

GitHub Actions en cada PR (`.github/workflows/ci.yml`): `pnpm install --frozen-lockfile` → `pnpm lint` → `pnpm typecheck` (`tsc --noEmit`) → `pnpm test` → `pnpm build`. E2E con Playwright contra la preview de Vercel (opcional en v1, obligatorio antes de lanzar). Las acciones de GitHub se fijan por tag mayor (`actions/checkout@v6`, `pnpm/action-setup`, `actions/setup-node` con `node-version: 24`).

### 15.4 Flujo de desarrollo: Codex construye, Claude valida

| Rol | Quién | Responsabilidad |
|---|---|---|
| Implementador | **OpenAI Codex** (Codex cloud conectado a `MendivilR/sofmeva`, o Codex CLI `@openai/codex` 0.179.0) | Ejecuta un paso de §16 por tarea, con el prompt de 16.4. Abre un PR por paso. Lee `AGENTS.md` |
| Revisor / QA | **Claude** (GitHub Action `anthropics/claude-code-action@v1`) | Revisa cada PR contra el blueprint y los criterios de aceptación. Lee `CLAUDE.md`. No escribe código de la app |
| Dueño | **Rudo** | Lanza las tareas de Codex, decide en desacuerdos y es el único que hace merge |

**Ciclo por paso:**

1. Rudo pega en Codex el prefijo común + el prompt del paso (16.4).
2. Codex trabaja en la rama `codex/step-NN-<slug>`, corre el comando de verificación y abre el PR `Step NN: <nombre>` contra `main`.
3. El CI corre lint, typecheck, tests y build. Vercel crea una preview.
4. Claude revisa automáticamente (al abrir el PR y en cada push) y publica un comentario con veredicto **APPROVE** o **CHANGES REQUESTED** y hallazgos etiquetados `[BLOCKER]`, `[MAJOR]`, `[MINOR]`.
5. Si hay `[BLOCKER]` o `[MAJOR]`: Rudo los pega en la misma tarea de Codex ("Corrige estos hallazgos de la revisión en la misma rama: …"). Codex hace push y Claude vuelve a revisar.
6. Merge (squash) solo con CI en verde + veredicto APPROVE. `[MINOR]` puede quedar como issue.
7. Siguiente paso. **Nunca** dos pasos en paralelo hasta el paso 9 (a partir de ahí, 10–11 y 12–14 pueden ir en paralelo).

**Qué valida Claude en cada PR (checklist del Anexo C):** cumple la fila del paso en §16 (alcance y criterio WHEN/SHALL); el comando de verificación pasa; nada fuera de alcance; versiones exactas de §4 sin cambios; RLS y secretos (service role solo en `lib/supabase/admin.ts`); textos solo en `messages/*.json` con paridad EN/ES; tokens de diseño y contraste de §3; accesibilidad de §14; `prefers-reduced-motion`; tests nuevos para la lógica nueva.

**Workflow `.github/workflows/claude-review.yml`** (se crea en el paso 1; requiere el secreto de repo `ANTHROPIC_API_KEY`):

```yaml
name: Claude Review
on:
  pull_request:
    types: [opened, synchronize, ready_for_review]

jobs:
  review:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      pull-requests: write
      id-token: write
    steps:
      - uses: actions/checkout@v6
        with:
          fetch-depth: 1
      - uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}
          track_progress: true
          prompt: |
            REPO: ${{ github.repository }}
            PR NUMBER: ${{ github.event.pull_request.number }}

            You are the QA reviewer for this project. Follow CLAUDE.md strictly.
            Identify the roadmap step from the PR title ("Step NN: ...") and review the
            diff against that row of BLUEPRINT.md section 16 and the sections it references.
            Do not write or push code.

            Post ONE top-level comment with `gh pr comment`, written in Spanish, with:
            1. Verdict on the first line: APPROVE or CHANGES REQUESTED.
            2. Acceptance criterion: met / not met, with evidence.
            3. Findings tagged [BLOCKER], [MAJOR] or [MINOR], each with file:line and the fix.
            Use inline comments for line-specific issues.
          claude_args: |
            --allowedTools "mcp__github_inline_comment__create_inline_comment,Bash(gh pr comment:*),Bash(gh pr diff:*),Bash(gh pr view:*),Read,Grep,Glob"
```

Configuración única: en el repo, *Settings → Secrets and variables → Actions* → `ANTHROPIC_API_KEY`; e instalar la GitHub App de Claude (desde Claude Code: `/install-github-app`). Protección de `main`: requerir el check `CI` y 1 aprobación de Rudo.


---

## 16. Roadmap y orden de construcción

Cada paso = **una tarea de Codex = una rama `codex/step-NN-<slug>` = un PR**. Cabe en una sesión y se considera terminado solo si su comando de verificación sale con código 0, el CI está en verde y Claude aprueba la revisión. Los prompts listos para pegar están en 16.4. Scripts esperados en `package.json`: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:e2e`.

| # | Paso | Criterio de aceptación | Verificación |
|---|---|---|---|
| 1 | **Scaffold**: Next 16.5.3 + TS 6.0.3 + Tailwind 4.3.5 + ESLint + vitest + Playwright, pnpm, Node 24, versiones exactas de la sección 4, `.env.example`, `AGENTS.md` (Anexo A), `CLAUDE.md` (Anexo C), workflows `ci.yml` y `claude-review.yml` (15.3–15.4) | WHEN se ejecuta el build THE SYSTEM SHALL compilar sin errores ni warnings de tipos | `pnpm lint && pnpm typecheck && pnpm build` |
| 2 | **Design tokens y fuentes**: colores, tipografías, escala, `Button`, `Sticker`, `Chip` | WHEN se renderiza `Button variant="primary"` THE SYSTEM SHALL usar fondo `#C8F135` y texto `#0B0B0B` | `pnpm test -- tokens` (test que lee `app/globals.css` y comprueba los hex de `@theme`) |
| 3 | **i18n**: next-intl, `[locale]`, `proxy.ts`, `en.json`/`es.json` completos (sección 9), `LanguageSwitcher` | WHEN se visita `/` THE SYSTEM SHALL responder en inglés con `lang="en"`; WHEN se visita `/es` THE SYSTEM SHALL responder en español con `lang="es"`; WHEN las claves de `en.json` y `es.json` difieren THE SYSTEM SHALL fallar el test | `pnpm test -- i18n && pnpm build` |
| 4 | **Supabase**: migración `0001_init.sql` (tablas, índices, triggers, `is_admin`, RLS, bucket y políticas), `seed.sql`, tipos generados, clientes | WHEN un cliente anónimo consulta `messages` THE SYSTEM SHALL devolver 0 filas; WHEN consulta `projects` THE SYSTEM SHALL devolver solo publicados | `pnpm supabase db reset && pnpm test -- rls` |
| 5 | **Layout público**: `SiteHeader`, `MobileCtaBar`, `SiteFooter`, skip link, `not-found` | WHEN el viewport es < 768 px y se pasa el hero THE SYSTEM SHALL mostrar la barra fija con "Book a call" | `pnpm test:e2e -- layout` |
| 6 | **Home parte 1**: Hero (video + poster), Marquee, LogoStrip, About, StatsBand, con datos de BD | WHEN `prefers-reduced-motion: reduce` THE SYSTEM SHALL mostrar el poster sin reproducir video y sin animar el marquee | `pnpm test:e2e -- home-hero` |
| 7 | **Home parte 2**: ServicesGrid, FeaturedWork (máx. 6 `featured`), Testimonials | WHEN hay 8 proyectos `featured` publicados THE SYSTEM SHALL mostrar los 6 primeros por `sort_order` | `pnpm test -- featured && pnpm build` |
| 7b | **Home creativa** (§3.3, §8.1, §9.7b): migración `0002_creative_home.sql` (`reels`, `about_photos`, columnas nuevas, RLS) y datos placeholder en `seed.sql`, `PhoneStack` en el hero, `ReelsWall`, `ServicesList`, bento en `FeaturedWork`, collage + `VideoDialog` en About, stats sobre video, carrusel de testimonios; e2e con datos en el job de BD del CI | WHEN hay reels publicados THE SYSTEM SHALL mostrar en el hero hasta 3 reels: primero los `in_hero` por `sort_order` y, si hay menos de 3, completar con los primeros del resto; el resto va al muro, sin repetir; WHEN `prefers-reduced-motion: reduce` THE SYSTEM SHALL no reproducir ningún video de la Home | `pnpm test -- reels && pnpm test:e2e -- home-creative home-hero` |
| 8 | **/work**: grid masonry, `CategoryFilter` por query param, `SmartVideo` en tarjetas | WHEN se visita `/work?category=photography` THE SYSTEM SHALL listar solo proyectos de esa categoría y marcar el chip activo | `pnpm test:e2e -- work-filter` |
| 9 | **/work/[slug]**: cabecera, métricas, bloques, galería, embeds con fachada, lightbox, pager, CTA | WHEN el slug no existe o no está publicado THE SYSTEM SHALL responder 404 | `pnpm test:e2e -- case-study` |
| 10 | **Contacto**: `ContactForm` + acción (zod, honeypot, trampa de tiempo, rate limit, insert, Resend, emails React Email) + `ContactChannels` | WHEN se envía un formulario válido THE SYSTEM SHALL guardar una fila en `messages` y llamar a Resend 2 veces; WHEN llega el 4.º envío del mismo IP en 10 min THE SYSTEM SHALL responder `rateLimited` sin guardar | `pnpm test -- contact` (Resend mockeado) |
| 11 | **Cal.com, WhatsApp, SMS, email + eventos de analítica** | WHEN se pulsa "Book a call" con `cal_link` configurado THE SYSTEM SHALL abrir el popup de Cal.com y registrar `cta_book` | `pnpm test:e2e -- cta` |
| 12 | **Admin: auth**: login, logout, reset, layout protegido, `noindex` | WHEN un usuario sin sesión visita `/admin` THE SYSTEM SHALL redirigir a `/admin/login`; WHEN un usuario autenticado que no está en `admins` entra THE SYSTEM SHALL cerrar su sesión y mostrar "Not authorized" | `pnpm test:e2e -- admin-auth` |
| 13 | **Admin: proyectos y medios**: lista ordenable, editor bilingüe, `MediaUploader`, embeds, publicar, preview, revalidación | WHEN Sofia publica un proyecto THE SYSTEM SHALL mostrarlo en `/work` en la siguiente carga sin redeploy | `pnpm test:e2e -- admin-projects` |
| 14 | **Admin: mensajes, servicios, stats, testimonios, logos, reels, fotos de About, categorías, settings, dashboard** | WHEN Sofia abre un mensaje `new` THE SYSTEM SHALL cambiar su estado a `read` | `pnpm test:e2e -- admin-content` |
| 15 | **SEO**: metadata por página, hreflang, sitemap, robots, OG image, JSON-LD | WHEN se pide `/sitemap.xml` THE SYSTEM SHALL incluir Home, Work y cada proyecto publicado en EN y ES; `/robots.txt` SHALL incluir `Disallow: /admin` | `pnpm test -- seo && pnpm build` |
| 16 | **Calidad**: pase de accesibilidad y rendimiento, CI en GitHub Actions | WHEN se audita la Home móvil en la preview THE SYSTEM SHALL obtener Performance ≥ 85 y Accessibility ≥ 95 | `pnpm dlx @lhci/cli autorun --collect.url=$PREVIEW_URL` (fijar versión de `@lhci/cli` del registry ese día) |
| 17 | **Lanzamiento**: Vercel prod, dominio `sofmeva.com`, Resend verificado, Cal.com, usuario admin, contenido real cargado por Sofia | WHEN se visita `https://sofmeva.com` THE SYSTEM SHALL responder 200 con HTTPS y `www` SHALL redirigir 301 al apex | `curl -sfI https://sofmeva.com && curl -sI https://www.sofmeva.com \| grep -q "308\|301"` |

### 16.1 Checklist de contenido que Sofia debe entregar (no bloquea el desarrollo)

- [ ] Video para el hero (10–20 s, vertical u horizontal) y foto para el poster
- [ ] Retrato para About y 3 fotos personales para el collage (con caption corto)
- [ ] 6–9 reels verticales (9:16, 10–30 s, MP4) con plataforma, vistas y link al post; 3 marcados para el hero
- [ ] Video intro de 30 s de Sofia hablando a cámara (opcional)
- [ ] Un video corto por servicio para el hover de la lista de servicios (opcional)
- [ ] CV en PDF (EN; ES opcional)
- [ ] 6–12 proyectos: portada, videos/links, cliente, año, rol, resultados
- [ ] Testimonios reales (reemplazan placeholders)
- [ ] Logos de marcas (SVG o PNG transparente)
- [ ] Email de contacto, número de WhatsApp, número para SMS, link de Cal.com, redes sociales

### 16.2 Después de v1 (no construir ahora)

Blog/notas, página `/about` extendida, press kit descargable, integración con métricas de TikTok/YouTube en vivo, notificación por WhatsApp de mensajes nuevos.

### 16.3 Skills recomendadas para Claude (revisión)

`playwright-cli` (verificar flujos E2E en la preview), `/claude-seo-ai:audit` (auditoría SEO antes de lanzar), `/humanizalo` (revisión del copy en español), `frontend-design` (revisión de fidelidad visual contra §3).

### 16.4 Prompts para Codex (uno por paso)

**Prefijo común — pegar siempre antes del prompt del paso:**

```text
Trabajas en el repo MendivilR/sofmeva. Antes de escribir código, lee completos AGENTS.md y BLUEPRINT.md.
Regla: implementa SOLO el paso indicado abajo. Nada de otros pasos, nada fuera del blueprint.
Usa exactamente las versiones de BLUEPRINT.md §4. No cambies BLUEPRINT.md, AGENTS.md ni CLAUDE.md.
Crea la rama codex/step-NN-<slug> desde main y abre un PR titulado "Step NN: <nombre>".
En la descripción del PR incluye: (1) lista de cambios, (2) salida del comando de verificación,
(3) desviaciones del blueprint ("ninguna" si no hay), (4) dudas abiertas.
Antes de abrir el PR deben pasar: pnpm lint && pnpm typecheck && el comando de verificación del paso.
```

**Paso 01 — Scaffold**
```text
Paso 01 (BLUEPRINT §16 fila 1, §4, §5.1, §15.1, §15.3, §15.4, Anexos A y C).
- Inicializa Next.js 16.5.3 (App Router, TypeScript 6.0.3, sin carpeta src/) con pnpm 12.30.1; "engines": {"node": "24.x"}; .nvmrc = 24.
- Instala TODAS las dependencias de §4 con versión exacta (sin ^). Para @dnd-kit/core consulta el registry y fija el latest compatible con @dnd-kit/sortable 10.0.0.
- Tailwind 4.3.5 con @tailwindcss/postcss; vitest 5.1.2 y @playwright/test 1.66.1 configurados.
- Scripts: dev, build, start, lint, typecheck (tsc --noEmit), test (vitest run), test:e2e (playwright test).
- Crea la estructura de carpetas de §5.1 (vacía con .gitkeep donde aplique), .env.example con las claves de §15.1, .gitignore con .env.local.
- Crea AGENTS.md (Anexo A) y CLAUDE.md (Anexo C) tal cual.
- Crea .github/workflows/ci.yml (§15.3) y .github/workflows/claude-review.yml (§15.4) tal cual.
- Un test trivial de vitest y uno de Playwright que cargue "/" para que ambos runners funcionen.
Verificación: pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

**Paso 02 — Tokens de diseño y fuentes**
```text
Paso 02 (§16 fila 2, §3.1–§3.3, §10.1).
- En app/globals.css define con @theme los colores de §3.1 (nombres ink, cream, magenta, magenta-deep, lime, white, muted), la escala tipográfica de §3.2 y radios de §3.3.
- Fuentes con next/font/google: Instrument Serif (400, normal + italic) y Archivo (variable, ejes wght y wdth), subsets latin y latin-ext, display swap, expuestas como variables CSS.
- Componentes components/ui/Button.tsx (variants primary/secondary/ghost, size, asChild), Sticker.tsx, Chip.tsx con foco visible.
- tests/unit/tokens.test.ts: lee app/globals.css y comprueba los 7 hex exactos de §3.1.
Verificación: pnpm test -- tokens && pnpm build
```

**Paso 03 — i18n**
```text
Paso 03 (§16 fila 3, §7, §9 completa, §13).
- next-intl 4.17.4: i18n/routing.ts (locales en/es, default en, localePrefix as-needed, localeDetection false), i18n/request.ts, i18n/navigation.ts.
- proxy.ts con createMiddleware(routing), excluyendo /admin, /api, /_next, /_vercel y archivos con extensión (aún sin lógica Supabase).
- Mueve las páginas a app/[locale]/ con setRequestLocale, generateStaticParams y <html lang={locale}>.
- messages/en.json y messages/es.json con TODAS las claves y textos de §9.1–§9.12 (textos exactos del blueprint).
- components/ui/LanguageSwitcher.tsx que conserva la ruta actual.
- lib/localize.ts con pick(row, field, locale) (fallback a _en) y su test.
- tests/unit/i18n.test.ts: falla si en.json y es.json no tienen exactamente las mismas claves.
Verificación: pnpm test -- i18n && pnpm build
```

**Paso 04 — Supabase: esquema, RLS, storage, seed**
```text
Paso 04 (§16 fila 4, §6 completa, §12.1).
- supabase init; supabase/migrations/0001_init.sql con: las 10 tablas de §6.1 que existen en la 0001 (todas menos reels y about_photos, que llegan en la 0002 del paso 07b) (columnas, checks, defaults y FKs exactos), índices, trigger set_updated_at, función is_admin(), RLS habilitado y políticas de §6.2, bucket "media" con límite 50 MB, tipos permitidos y políticas de §6.3.
- supabase/seed.sql según §6.4 con los textos de §9.6, §9.7 y §9.10.
- lib/supabase/server.ts (SSR con cookies, @supabase/ssr), browser.ts, admin.ts (service role, import 'server-only'), types.ts generado.
- lib/queries.ts con lecturas públicas: getSettings, getStats, getServices, getCategories, getFeaturedProjects(limit 6), getProjects(categorySlug?), getProjectBySlug, getTestimonials, getLogos.
- tests/unit/rls.test.ts contra el Supabase local: anónimo lee 0 filas de messages, solo proyectos publicados, no puede insertar en projects.
Verificación: pnpm supabase db reset && pnpm test -- rls
```

**Paso 05 — Layout público**
```text
Paso 05 (§16 fila 5, §8.1 filas Header/Footer/Barra móvil, §9.1, §9.12, §14 accesibilidad).
- SiteHeader (transparente sobre hero, crema con scroll, nav con anclas, LanguageSwitcher, botón Book a call que por ahora hace scroll a #contact), MobileCtaBar (< 768 px, aparece tras el hero), SiteFooter, link "Skip to content", app/[locale]/not-found.tsx con textos de §9.12.
- @vercel/analytics <Analytics /> en el layout público.
- tests/e2e/layout.spec.ts: en viewport 390x844, tras hacer scroll más allá del hero aparece la barra con "Book a call"; Tab desde el inicio enfoca primero "Skip to content".
Verificación: pnpm test:e2e -- layout
```

**Paso 06 — Home parte 1**
```text
Paso 06 (§16 fila 6, §8.1 filas 2–6, §3.3, §9.2–§9.6, §10.1).
- Componentes SmartVideo, Reveal, Counter, Marquee (§10.1) con soporte de prefers-reduced-motion.
- Secciones Hero, ServicesMarquee, LogoStrip, About, StatsBand leyendo datos con lib/queries.ts; poster del hero como imagen LCP con priority. Page con export const revalidate = 3600.
- Si un asset no existe en settings, usar un placeholder local en public/placeholders/.
- tests/e2e/home-hero.spec.ts: con reducedMotion "reduce" el video del hero no se reproduce (paused) y el marquee no anima.
Verificación: pnpm test:e2e -- home-hero
```

**Paso 07 — Home parte 2**
```text
Paso 07 (§16 fila 7, §8.1 filas 7–9, §9.7, §9.8, §9.10, §10.3 ProjectCard).
- ServicesGrid (tarjetas 01–05 + nota sin precios), FeaturedWork (máx. 6 featured por sort_order, grid editorial asimétrico, botón See all work), ProjectCard con video en hover/viewport, Testimonials (fondo magenta, Instrument Serif italic).
- Lógica de selección de destacados en una función pura con test.
- tests/unit/featured.test.ts: con 8 proyectos featured publicados devuelve los 6 primeros por sort_order.
Verificación: pnpm test -- featured && pnpm build
```

**Paso 07b — Home creativa**
```text
Paso 07b (§16 fila 7b, §3.3 "Home creativa", §6.1 reels/about_photos, §8.1, §9.7b, §10.1 PhoneFrame/VideoDialog, §10.2). Referencia visual obligatoria: docs/design/home-creative.jpg. Solo fija el estilo: el orden y el contenido de las secciones los manda §8.1 (incluida LogoStrip). Las notas punteadas numeradas son anotaciones, no se construyen; contact no entra en este paso.
- supabase/migrations/0002_creative_home.sql: tablas reels y about_photos con RLS como §6.2, columnas nuevas en site_settings y services, índices. Los datos placeholder (6 reels, 3 con in_hero; 3 about_photos, published = true, is_placeholder = true) van en supabase/seed.sql, no en la migración, apuntando a public/placeholders/. Regenerar lib/supabase/types.ts. Queries getReels() y getAboutPhotos() en lib/queries.ts.
- Función pura splitReels(reels) en lib/reels.ts → { hero: hasta 3 (primero los in_hero por sort_order; si hay menos de 3, se completa con los primeros del resto), wall: el resto, sin repetir }. tests/unit/reels.test.ts cubre 0, 1, 3 y 4 marcados, y 2 reels en total.
- Componentes y secciones según §8.1 filas 2–9: PhoneFrame, PhoneStack, ReelsWall, ServicesList (reemplaza ServicesGrid), FeaturedWork bento, PhotoCollage + VideoDialog en About, StatsBand sobre video (arregla el desborde de "1.1M+" en 1024–1440 px), Testimonials carrusel. Reutiliza SmartVideo (reduced motion = poster, sin reproducir), HoverVideo, Counter, Sticker.
- Placeholders: genera en public/placeholders/ 6 posters 9:16 y 3 fotos 4:5 para el collage, y usa hero-loop.mp4 como video; nada de assets externos.
- Rendimiento: preload="none" en todos los videos menos el celular central del hero; solo se reproduce lo que está en viewport; en móvil, máximo 2 videos reproduciéndose a la vez. El poster del celular central es la imagen LCP (next/image con preload y fetchPriority="high").
- Contraste: texto pequeño sobre magenta (sticker "EN · ES", círculo "Play") en white negrita.
- Accesibilidad: el muro es una región con aria-label y foco por teclado; el carrusel tiene botones con aria-label y región aria-live="polite"; VideoDialog con Esc y foco devuelto; texto blanco sobre video con degradado.
- CI: en el job "Database (RLS)", después de db reset, exporta NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY de `pnpm supabase status -o env`, instala Chromium de Playwright y corre `pnpm build && pnpm test:e2e -- home-creative home-hero`.
- Cambia hero.pause/hero.play en EN/ES a "Pause videos"/"Play videos" y "Pausar videos"/"Reproducir videos" (ya no es un fondo) y ajusta los selectores de los specs.
- Sin reels publicados (prod recién lanzado o local sin Supabase), el hero muestra un solo PhoneFrame central con hero_video_path/hero_poster_path o los placeholders hero-loop.mp4/hero-poster.jpg.
- Actualiza tests/e2e/home-hero.spec.ts al hero nuevo: con reduced motion ningún video de PhoneStack se reproduce y el marquee no anima; con movimiento, el botón pausa/play del hero pausa los reels; el poster del celular central lleva fetchpriority="high"; sin Supabase (0 reels) hay exactamente 1 video en #hero. El caso de 0 reels hace test.skip cuando NEXT_PUBLIC_SUPABASE_URL está definida, y los casos con datos del seed hacen test.skip cuando no lo está (así pasan local y CI).
- tests/e2e/home-creative.spec.ts: con datos del seed, el hero muestra 3 reels y el muro el resto sin repetir; con reducedMotion "reduce" ningún video de la Home está reproduciéndose; el carrusel cambia de cita con el botón Next.
Verificación: pnpm test -- reels && pnpm test:e2e -- home-creative home-hero
```

**Paso 08 — /work**
```text
Paso 08 (§16 fila 8, §8.2, §9.8, §10.3).
- app/[locale]/work/page.tsx: título, intro, CategoryFilter como links con ?category=<slug> (funciona sin JS, chip activo con aria-current), WorkGrid masonry con CSS columns respetando aspect ratio, estado vacío, CTA final. generateMetadata con §9.14.
- tests/e2e/work-filter.spec.ts: /work?category=photography muestra solo proyectos de esa categoría y el chip activo tiene aria-current.
Verificación: pnpm test:e2e -- work-filter
```

**Paso 09 — /work/[slug]**
```text
Paso 09 (§16 fila 9, §8.3, §9.9, §10.1 Embed/Lightbox, §10.3).
- Página de caso: CaseHeader, media principal, MetricsRow, CaseBlocks (omitir vacíos), MediaGallery (imagen, video, embed de YouTube/TikTok con fachada), Lightbox accesible (Esc, foco atrapado), ProjectPager, CTA.
- generateStaticParams para slugs publicados; notFound() si no existe o no está publicado. generateMetadata con §9.14 y OG con la portada.
- tests/e2e/case-study.spec.ts: un slug inexistente responde 404; el lightbox se cierra con Escape.
Verificación: pnpm test:e2e -- case-study
```

**Paso 10 — Formulario de contacto**
```text
Paso 10 (§16 fila 10, §8.1 fila 10, §9.11, §9.13, §12.2).
- lib/validation.ts con el esquema zod de §12.2 (compartido cliente/servidor).
- lib/actions/contact.ts: honeypot "website", trampa de tiempo firmada con HMAC (CONTACT_FORM_SECRET, mínimo 3 s), rate limit por ip_hash (3 en 10 min), insert con lib/supabase/admin.ts, envío con Resend de emails/NewMessage.tsx a contact_email (replyTo remitente) y emails/AutoReply.tsx en el idioma del remitente, email_sent = true solo si Resend responde OK. El mensaje se guarda aunque falle Resend.
- ContactForm (react-hook-form + zod, estados sending/success/error/rateLimited con aria-live), ContactSection.
- tests/unit/contact.test.ts con Resend y Supabase mockeados: envío válido guarda 1 fila y llama a Resend 2 veces; honeypot lleno no guarda; 4.º envío del mismo ip_hash en 10 min devuelve rateLimited; fallo de Resend guarda con email_sent false.
Verificación: pnpm test -- contact
```

**Paso 11 — Cal.com, WhatsApp, SMS, email y analítica**
```text
Paso 11 (§16 fila 11, §12.3, §12.4, §12.5).
- CalButton con @calcom/embed-react 1.5.3 en modo popup, namespace "intro", tema claro y cal-brand #E6007E; si cal_link vacío, scroll a #contact. Conecta el botón del header, hero, barra móvil y CTAs de casos.
- ContactChannels con wa.me (texto prellenado de §9.11), sms:, mailto:.
- track() de @vercel/analytics: cta_book, cta_whatsapp, cta_sms, cta_email, form_submit, resume_download.
- tests/e2e/cta.spec.ts: con cal_link configurado, el clic en Book a call abre el popup de Cal.com; los links de WhatsApp/SMS/email tienen el href correcto.
Verificación: pnpm test:e2e -- cta
```

**Paso 12 — Admin: autenticación**
```text
Paso 12 (§16 fila 12, §11 párrafo de acceso, §5 decisión 5).
- proxy.ts: para /admin/* refresca la sesión con @supabase/ssr.
- app/admin/login (email + contraseña, "Forgot password" con reset de Supabase), logout, app/admin/(protected)/layout.tsx que verifica getUser() + is_admin(); si no es admin, cierra sesión y muestra "Not authorized". robots noindex en todo /admin. UI en inglés.
- AdminShell (sidebar con todas las pantallas de §11, aunque aún vacías).
- tests/e2e/admin-auth.spec.ts: sin sesión, /admin redirige a /admin/login; usuario no admin ve "Not authorized".
Verificación: pnpm test:e2e -- admin-auth
```

**Paso 13 — Admin: proyectos y medios**
```text
Paso 13 (§16 fila 13, §11 filas Projects y Project editor, §6.1 projects/project_media, §6.3, §10.4).
- Lista de proyectos con SortableList (dnd-kit), crear, editar, duplicar, eliminar con ConfirmDialog.
- Editor con BilingualField para cada texto, métricas editables, MediaUploader (subida directa a bucket media en projects/<id>/, valida tipo y 50 MB, progreso), embeds por URL, reordenar galería, alt bilingüe obligatorio, toggles featured/published, slug autogenerado editable, botón Preview.
- Toda acción: zod → cliente autenticado (RLS) → revalidatePath('/', 'layout') → toast.
- tests/e2e/admin-projects.spec.ts: publicar un proyecto lo hace visible en /work en la siguiente carga.
Verificación: pnpm test:e2e -- admin-projects
```

**Paso 14 — Admin: resto de pantallas**
```text
Paso 14 (§16 fila 14, §11 filas Dashboard, Messages, Services, Stats, Testimonials, Logos, Reels, About photos, Categories, Settings).
- Dashboard, bandeja de mensajes (filtros por status y tipo, abrir marca read, Reply by email con mailto, Mark replied, Archive, Delete), CRUD de servicios, stats, testimonios (aviso de placeholder), logos (aviso de placeholder), categorías, Reels (§11), About photos (§11) y Settings (todos los campos de site_settings, subida de CV, video de fondo (respaldo del hero + Stats) y poster, foto de about, video intro y su poster). Services incluye el video de preview.
- Misma regla de revalidación y toasts que el paso 13.
- tests/e2e/admin-content.spec.ts: abrir un mensaje new lo cambia a read; editar un stat se refleja en la Home.
Verificación: pnpm test:e2e -- admin-content
```

**Paso 15 — SEO**
```text
Paso 15 (§16 fila 15, §9.14, §14 SEO).
- generateMetadata en todas las páginas públicas con alternates.languages (en, es, x-default) y canonical; app/sitemap.ts; app/robots.ts con Disallow /admin; app/opengraph-image.tsx (1200x630, ink + Instrument Serif + sticker lima); JSON-LD Person + ProfessionalService en Home.
- tests/unit/seo.test.ts: el sitemap incluye Home, Work y cada proyecto publicado en EN y ES; robots incluye Disallow: /admin.
Verificación: pnpm test -- seo && pnpm build
```

**Paso 16 — Calidad**
```text
Paso 16 (§16 fila 16, §14 rendimiento y accesibilidad).
- Corrige lo que falte para Lighthouse móvil Performance >= 85 y Accessibility >= 95 en la Home de la preview: tamaños de imagen, sizes, preload del poster, fachadas de embeds, contraste, labels, foco.
- Agrega lighthouserc.json y un job opcional de Lighthouse CI en ci.yml. Fija la versión de @lhci/cli consultando el registry ese día.
- Documenta en el PR los puntajes antes/después.
Verificación: pnpm dlx @lhci/cli@<versión fijada> autorun --collect.url=$PREVIEW_URL
```

**Paso 17 — Lanzamiento**
```text
Paso 17 (§16 fila 17, §15.2).
- Sin código nuevo salvo ajustes de configuración: vercel.json solo si hace falta para la redirección www → apex.
- Escribe docs/LAUNCH.md con el checklist de §15.2 marcado y los pasos manuales que Rudo/Sofia deben hacer (DNS, Resend, Cal.com, usuario admin, contenido de §16.1).
Verificación: curl -sfI https://sofmeva.com && curl -sI https://www.sofmeva.com | grep -qE "301|308"
```

**Prompt para correcciones tras la revisión de Claude:**
```text
Claude revisó el PR "Step NN: <nombre>". Corrige en la misma rama todos los hallazgos [BLOCKER] y [MAJOR] de abajo,
sin tocar nada fuera de ellos. Responde cada hallazgo en la descripción del PR con "corregido: <cómo>" o
"no aplica: <por qué>". Vuelve a correr el comando de verificación del paso y pega la salida.

<pegar aquí el comentario de Claude>
```

---

## Anexo A — `AGENTS.md` para el repositorio del sitio (Codex)

Codex lee `AGENTS.md` de la raíz del repo en cada tarea. Crearlo tal cual en el paso 1.

```markdown
# sofmeva.com — Portafolio de Sofia Mendivil (instrucciones para Codex)

Sitio bilingüe (EN por defecto, ES en /es) con panel de admin. Spec completa: BLUEPRINT.md.
Construye en el orden de la sección 16 del blueprint. Un paso a la vez; no avances hasta que su comando de verificación salga con 0.

## Stack (versiones exactas, no actualizar sin pedirlo)
Node 24.x · pnpm 12.30.1 · Next 16.5.3 (App Router) · React 19.3.1 · TypeScript 6.0.3 · Tailwind 4.3.5 ·
next-intl 4.17.4 · @supabase/supabase-js 2.120.1 · @supabase/ssr 0.12.7 · resend 6.49.0 ·
@react-email/components 1.0.12 · @calcom/embed-react 1.5.3 · zod 4.6.7 · react-hook-form 7.93.0 ·
motion 15.0.3 · @vercel/analytics 2.0.1 · vitest 5.1.2 · @playwright/test 1.66.1

## Comandos
pnpm dev · pnpm build · pnpm lint · pnpm typecheck · pnpm test · pnpm test:e2e
pnpm supabase db reset (local) · pnpm supabase gen types typescript --project-id $SUPABASE_PROJECT_ID > lib/supabase/types.ts

## Reglas
- Textos de UI solo en messages/en.json y messages/es.json; ambos con las mismas claves.
- Contenido de BD bilingüe con columnas _en/_es; usar pick(row, field, locale) (fallback a _en).
- Lecturas públicas: Server Components + cliente anónimo + RLS. Escrituras: Server Actions en /admin.
- SUPABASE_SERVICE_ROLE_KEY solo en lib/supabase/admin.ts (import 'server-only'), solo para la acción de contacto.
- Toda acción del admin termina con revalidatePath('/', 'layout').
- next/image para toda imagen; SmartVideo para todo video; respetar prefers-reduced-motion.
- Colores y fuentes solo vía tokens de Tailwind (@theme). Nunca texto lima sobre crema.
- Mensaje de contacto: se guarda aunque falle Resend.
- No agregar dependencias fuera de esta lista sin preguntar. No agregar features fuera del blueprint.
- /admin nunca se indexa ni se traduce.
- Tests: vitest para lógica, Playwright para flujos. Commit por paso del roadmap.

## Forma de trabajo
- Una tarea = un paso de BLUEPRINT.md §16 = una rama codex/step-NN-<slug> = un PR contra main.
- Descripción del PR: qué se hizo, salida del comando de verificación, desviaciones del blueprint (ideal: "ninguna").
- Claude revisa cada PR. Si deja hallazgos [BLOCKER] o [MAJOR], corrígelos en la misma rama y responde cada uno.
- Nunca cambies versiones, BLUEPRINT.md, AGENTS.md ni CLAUDE.md sin que la tarea lo pida.
```

---

## Anexo B — Supuestos documentados

| # | Supuesto | Motivo |
|---|---|---|
| B1 | El código y este blueprint viven en `MendivilR/sofmeva` (raíz) | Pedido explícito del usuario; la herramienta de diseño (`the-architect`) queda separada del producto |
| B2 | Detección automática de idioma apagada; inglés siempre por defecto | Pedido explícito: default English |
| B3 | UI del admin en inglés | Usuaria bilingüe; etiquetas coinciden con los campos EN/ES |
| B4 | Anti-spam con honeypot + trampa de tiempo + rate limit, sin CAPTCHA | Evita otra cuenta/servicio; se agrega Turnstile solo si llega spam real |
| B5 | Videos largos como embeds de YouTube/TikTok; solo loops cortos en Storage | Mantiene Supabase en plan gratuito y el sitio rápido |
| B6 | Número de WhatsApp, SMS, email y link de Cal.com se cargan en Settings del admin | Son datos de Sofia, no del código |
| B7 | Testimonios y logos arrancan como placeholders marcados | Pedido explícito; Sofia los entrega después |
| B8 | Codex desarrolla y Claude revisa; Claude no escribe código de la app salvo que se le pida explícitamente | Pedido explícito del usuario |
| B9 | La revisión automática usa `anthropics/claude-code-action@v1` con el secreto `ANTHROPIC_API_KEY` en el repo; sin ese secreto, la revisión se hace manualmente desde una sesión de Claude Code sobre el PR | Requiere una clave de API de Anthropic propia |

---

## Anexo C — `CLAUDE.md` para el repositorio del sitio (Claude como revisor)

Crearlo tal cual en el paso 1. Lo lee la GitHub Action de revisión y cualquier sesión de Claude Code abierta sobre el repo.

```markdown
# sofmeva.com — Instrucciones para Claude (revisor y QA)

En este repo **Codex escribe el código y Claude lo valida**. Tu rol es revisar PRs y asegurar calidad.
No escribas ni hagas push de código de la app salvo que Rudo lo pida explícitamente.
Fuente de verdad: BLUEPRINT.md. Reglas de implementación: AGENTS.md (aplícalas al revisar).

## Cómo revisar un PR
1. Identifica el paso por el título "Step NN: ..." y lee su fila en BLUEPRINT.md §16 y las secciones que referencia.
2. Verifica el criterio WHEN/SHALL con evidencia del diff y de los tests. Si puedes, corre el comando de verificación.
3. Escribe UN comentario en español: primera línea APPROVE o CHANGES REQUESTED; luego criterio cumplido/no cumplido; luego hallazgos.
4. Etiquetas: [BLOCKER] rompe el criterio, la seguridad o el build · [MAJOR] se aparta del blueprint o falta un test · [MINOR] estilo o mejora.
5. CHANGES REQUESTED si hay al menos un [BLOCKER] o [MAJOR]. Cada hallazgo con archivo:línea y la corrección concreta.

## Checklist obligatorio
- [ ] Solo el alcance del paso; nada de otros pasos ni features fuera del blueprint
- [ ] Versiones exactas de BLUEPRINT.md §4, sin ^ ni ~, sin dependencias nuevas no listadas
- [ ] SUPABASE_SERVICE_ROLE_KEY solo en lib/supabase/admin.ts con import 'server-only'; ningún secreto con NEXT_PUBLIC_
- [ ] Migraciones con RLS habilitado y políticas de §6.2; escrituras solo vía Server Actions de /admin
- [ ] Textos de UI solo en messages/en.json y es.json, con las mismas claves; contenido de BD con pick()
- [ ] Colores/fuentes solo por tokens de §3; nunca texto lima sobre crema; magenta solo >= 24 px sobre crema
- [ ] Accesibilidad: alt, labels, foco visible, teclado, aria-live en formularios, prefers-reduced-motion
- [ ] next/image para imágenes; SmartVideo para videos; embeds con fachada
- [ ] Acciones del admin terminan con revalidatePath('/', 'layout')
- [ ] Tests nuevos para la lógica nueva; el comando de verificación del paso sale con 0
- [ ] /admin con noindex y fuera de [locale]

## No hagas
- Aprobar con [BLOCKER] o [MAJOR] abiertos.
- Pedir cambios fuera del alcance del paso (anótalos como [MINOR] sugeridos para un paso futuro).
- Reescribir el PR tú mismo.
```
