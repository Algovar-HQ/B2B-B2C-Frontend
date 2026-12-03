<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Working rules (project rule)

Also read `CLAUDE.md` before any change. Its working agreement, component index, and data, API and
form rules apply to every AI agent, not only Claude Code.

## Project structure (project rule)

A B2B + B2C marketplace (Alibaba-style) with two audiences only: **customers** who buy and
**businesses** who source and sell. This repository is the Next.js frontend.

Use npm. Put new code here; do not invent other top-level folders:

| Code | Location |
| --- | --- |
| Public storefront route (home, search, product, cart) | `app/(marketplace)/<route>/page.tsx` |
| Sign in / register route | `app/(auth)/<route>/page.tsx` * |
| Customer area route | `app/account/…` * |
| Business (seller) area route | `app/business/…` * |
| Generic primitive, no business meaning | `components/ui/` |
| Composite built from `ui`, reused across features | `components/common/` * |
| Header, footer, search box and other shared chrome | `components/layout/` |
| Product UI used on more than one page | `components/product/` |
| UI for one feature | `components/<feature>/` (e.g. `home/`) |
| Style guide sections (`/style-guide`) | `components/showcase/` |
| Domain type shared by features | `types/<entity>.ts` |
| Helpers and data access, no JSX | `lib/` (API calls in `lib/api/` *) |
| Zod schemas | `lib/schemas/` * |
| Client hooks, including React Query hooks | `hooks/` * |
| Zustand stores (client state only, never server data) | `stores/` * |
| Static placeholder content until the API exists | `data/` |
| Project agent skills | `.claude/skills/<name>/SKILL.md` |

\* Does not exist yet. Create it with the first real file; never commit empty folders.

Rules:

- `app/` is routing only: pages stay thin and pass data to components as props.
- The root layout holds only `<html>`/`<body>`. Each area owns its chrome in its own `layout.tsx`.
- Imports point one way: `app` → feature components → `product` / `layout` → `common` → `ui` → `lib` / `types`.
  Never import one feature folder from another; move the shared part up instead.
- `components/ui/` uses lowercase file names and named exports, matching what `shadcn add`
  generates. Everywhere else: one component per PascalCase file, default export, folder `index.ts`.
- Do not run `shadcn add` with `--overwrite` on an existing primitive.
- Import across folders with `@/`. Server Components by default; add `"use client"` only for
  state, events or browser APIs, on the smallest component that needs it.

## Project design system (project rule)

For **any** UI, styling, layout, theme, color, typography, radius, shadow, font,
container, spacing, motion, or frontend design work in this repository:

1. Load the `design-system` skill (`.claude/skills/design-system`) before making any design decision.
2. Read `docs/design-rules.md` and `styles/tokens.css` before editing a component or CSS.
3. Use only token-backed utilities. Never hardcode colors, hex values, palette names,
   pixel radii, shadows, font sizes, or container widths in components or pages.
4. Add new values as semantic tokens in `styles/tokens.css` (light and `.dark`), then
   map them in `app/globals.css` if a utility is needed. Update `docs/design-rules.md`.
5. Follow the review checklist in `docs/design-rules.md` §14, including states,
   accessibility, dark mode, responsive behavior, motion, and copy.
6. Keep the ecommerce constraints: wholesale palette (neutral, primary orange
   `#FA6400`, accent red `#FF2D0D`), one gradient button style, 1440px max page width,
   tight radii (8px max), four-tab header and wide bordered search section.
7. Verify with `npm run build` and `npm run lint` (ask first).

Do not edit the managed Next.js blocks above; the sections below them are project-owned.

