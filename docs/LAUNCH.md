# Lanzamiento de sofmeva.com (paso 17)

Checklist de BLUEPRINT.md §15.2 y pasos manuales para Rudo y Sofia.
Marca cada casilla cuando se confirme en producción.

## 1. Estado de §15.2

- [x] **Repo** `MendivilR/sofmeva`, rama `main` protegida, merge solo por PR con CI en verde y revisión aprobada.
- [x] **Supabase de producción** (ref `exonjrovfyhwpfjmqujb`): migraciones y RLS aplicadas.
- [ ] **Supabase**: `seed.sql` (solo si se quiere contenido de ejemplo) y usuario admin de Sofia (ver §3).
- [x] **Vercel**: proyecto `sofmeva` importado, framework Next.js, Node 24.x, variables de Production cargadas.
- [x] **Vercel**: deploy de `main` en verde tras el Redeploy.
- [ ] **Vercel**: variables también en Preview (para que las previews de PR tengan datos).
- [x] **Dominio**: `sofmeva.com` y `www.sofmeva.com` agregados en Vercel; DNS en Namecheap (ver §2); `www` redirige al apex.
- [ ] **Resend**: dominio `sofmeva.com` verificado (ver §4).
- [ ] **Cal.com**: evento creado y link pegado en Settings del admin (ver §5).
- [x] **Previews** automáticas por PR y producción al hacer merge a `main`.

## 2. Dominio y DNS (Rudo)

**En Vercel** → proyecto `sofmeva` → Settings → Domains:

1. Agrega `sofmeva.com` (producción).
2. Agrega `www.sofmeva.com` con **Redirect to** `sofmeva.com`, código **308** (o 301).

> Vercel suele marcar `www` como principal y redirigir el apex a `www`. Si `sofmeva.com` aparece con
> "Redirect to www.sofmeva.com", edítalo para quitar la redirección y conectarlo a Production; el principal es el apex.
> Deja la casilla de Dominio de §1 sin marcar hasta que la verificación de abajo salga con 0.

**En Namecheap** → Hosting → cPanel → **Zone Editor** → `sofmeva.com` → Manage:

| Tipo  | Nombre | Valor                  | Acción |
|-------|--------|------------------------|--------|
| A     | `@`    | `76.76.21.21`          | Editar el A existente del apex (no crear un segundo A) |
| CNAME | `www`  | `cname.vercel-dns.com` | Si `www` ya existe como A o CNAME, editarlo |

- **No tocar** MX, SPF (`TXT v=spf1 …`), DKIM ni registros `mail`, `webmail`, `cpanel`, `autodiscover`: siguen sirviendo el correo de Namecheap.
- Si hay registros `AAAA` en `@` o `www`, bórralos: dirigen el tráfico IPv6 al hosting viejo.
- Si Vercel pide un `TXT _vercel` de verificación, agrégalo tal cual.
- Propagación: de minutos a pocas horas. Vercel emite el certificado HTTPS solo.
- Verificado el 2026-12-21: `sofmeva.com` → 200, `www.sofmeva.com` → 308 a `https://sofmeva.com/`, comando de abajo sale con 0.

**Verificación del paso 17:**

```bash
curl -sfI https://sofmeva.com && curl -sI https://www.sofmeva.com | grep -qE "301|308"
```

## 3. Usuario admin de Sofia (Rudo)

1. Supabase → proyecto `exonjrovfyhwpfjmqujb` → Authentication → Users → **Add user** → *Create new user* con el email de Sofia, una contraseña temporal y **Auto Confirm User** marcado.
2. Copia el `UID` del usuario y corre en SQL Editor:

   ```sql
   insert into public.admins (user_id) values ('<uuid>');
   ```

3. Authentication → URL Configuration:
   - **Site URL**: `https://sofmeva.com`
   - **Redirect URLs**: `https://sofmeva.com/admin/login*` (lo usa "olvidé mi contraseña").
4. Sofia entra en `https://sofmeva.com/admin/login` y cambia la contraseña con "olvidé mi contraseña".
   El reset solo funciona desde producción: en una preview, `redirectTo` usa el origin de la preview y Supabase lo rechaza.

## 4. Resend (Rudo)

1. Resend → Domains → **Add domain** `sofmeva.com` (región `us-east-1`).
2. Resend muestra los registros. En el **Zone Editor** de Namecheap agrega exactamente los que indique; normalmente son:
   - `TXT resend._domainkey` (DKIM)
   - `MX send` → `feedback-smtp.us-east-1.amazonses.com` prioridad 10
   - `TXT send` → `v=spf1 include:amazonses.com ~all`

   Van en el subdominio `send`, así que **no** chocan con el MX ni el SPF del correo del apex. No edites el SPF de `@`.
3. Opcional: `TXT _dmarc` → `v=DMARC1; p=none;` si todavía no existe uno.
4. Espera a que Resend marque el dominio como **Verified**.
5. En Vercel (Production y Preview): `RESEND_API_KEY` = clave de Resend con permiso *Sending access* y `RESEND_FROM` = `Sofia Mendivil <hello@sofmeva.com>`. Redeploy.
6. Prueba: envía el formulario de contacto. Deben llegar el aviso a `contact_email` (Settings del admin) y la respuesta automática al remitente.

## 5. Cal.com (Sofia)

1. Crea la cuenta y un evento (por ejemplo "Discovery call", 30 min).
2. Copia el link público (`https://cal.com/<usuario>/<evento>`).
3. En `/admin` → Settings, pégalo en **Cal.com link** y guarda. El botón "Book a call" del hero y de contacto lo usan.

## 6. Contenido real (Sofia, §16.1)

Se carga todo desde `/admin`:

- [ ] Video del hero (10–20 s) y foto para el poster
- [ ] Retrato para About y 3 fotos personales con caption
- [ ] 6–9 reels verticales (9:16, MP4) con plataforma, vistas y link; 3 marcados para el hero
- [ ] Video intro de 30 s (opcional)
- [ ] Video corto por servicio (opcional)
- [ ] CV en PDF (EN; ES opcional)
- [ ] 6–12 proyectos: portada, videos/links, cliente, año, rol, resultados
- [ ] Testimonios reales
- [ ] Logos de marcas (SVG o PNG transparente)
- [ ] Settings: email de contacto, WhatsApp, SMS, Cal.com y redes sociales

## 7. Después de lanzar

- [x] Repetir Lighthouse móvil sobre producción y anotar puntajes (pendiente del paso 16).
  2026-12-21, Lighthouse 13.9.1 móvil sobre `https://sofmeva.com`: **Performance 91 · Accessibility 100**.

  ```bash
  pnpm dlx @lhci/cli@0.18.0 autorun --collect.url=https://sofmeva.com
  ```

  Umbral: Performance ≥ 85, Accessibility ≥ 95.
- [ ] Google Search Console: agregar `sofmeva.com` y enviar `https://sofmeva.com/sitemap.xml`.
- [ ] Revisar `/robots.txt` y que `/admin` responda con `noindex`.
