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
