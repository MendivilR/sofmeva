# Skills (from MendivilR/claude-webkit)

Copied from https://github.com/MendivilR/claude-webkit `.claude/skills/`. Licenses and
upstream sources: `ATTRIBUTION.md` and each skill's `LICENSE`/`NOTICE`.

They are a quality layer for this repo. **BLUEPRINT.md always wins** on stack, versions,
structure, colors, fonts and copy. Ignore claude-webkit's questionnaire, its `create-next-app`
/ shadcn scaffold and its footer credit.

| Area | Skills |
|---|---|
| Visual quality (within §3 tokens) | `frontend-design`, `web-design-guidelines` |
| Components and a11y | `building-components` (no shadcn here: components are hand-built per §10) |
| Motion | `animate` → `emil-design-eng`; `find-animation-opportunities`; `review-animations` (manual gate, invoke by name); `animation-vocabulary` |
| React/Next performance | `vercel-react-best-practices` |
| Copy | `humanizer` |
| SEO | `seo-audit` |
| Visual QA | `playwright-cli` |

Motion rules taken from claude-webkit: never `ease-in` on UI (use `--ease-out`), UI motion
under 300 ms (hero and scroll reveals may run up to 800 ms), never `scale(0)`, no
`transition: all`, buttons get `:active { transform: scale(0.97) }`, hover effects behind
`@media (hover: hover) and (pointer: fine)`, reduced motion is gentler, not zero.
