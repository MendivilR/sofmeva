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
