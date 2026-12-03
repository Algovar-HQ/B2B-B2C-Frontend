# CLAUDE.md — B2B / B2C marketplace frontend

Guidance for Claude Code (claude.ai/code) and every other AI agent working in this repository.

@AGENTS.md

> `AGENTS.md` (imported above) owns the **project structure** and **design system** rules, shared by
> all agents. This file owns everything else. Keep each rule in one place only.

## What is this

An Alibaba-style marketplace with two audiences only: **customers** who buy and **businesses** who
source and sell. There is no admin area. This repository is the frontend; no backend API is
connected yet, so pages read placeholder content from `data/`.

## Stack

Next.js 16 (App Router, Cache Components, Turbopack) + React 19 + TypeScript, **npm**. Tailwind v4,
shadcn/ui on Radix, Lucide icons. ESLint flat config (`eslint.config.mjs`).

Installed but not used yet: TanStack Query, Zustand, React Hook Form, Zod. Use these for their jobs;
do not add alternatives.

## Commands

```bash
npm run dev       # dev server, http://localhost:3000
npm run build     # production build, includes the type check
npm run build:rc  # staging build, uses .env.staging
npm run lint      # ESLint
npm run start     # serve the production build
```

No test runner is configured. Type check alone: `npx next typegen`, then `npx tsc --noEmit`
(without `typegen` first, `LayoutProps` / `PageProps` are unknown).

## File size & single responsibility

One file = one responsibility. A source file past **~300 lines** (or a React component past **~250**)
is a smell — split it: sub-components → `components/<feature>/`, hooks → `hooks/`, helpers → `lib/`,
API glue → `lib/api/`.

## Working agreement (mandatory)

Applies to every `.ts` / `.tsx` file you touch in `app/`, `components/`, `lib/`, `types/`, `hooks/`
and `stores/`. The repo reaches this standard **file by file as touched**, never in one sweep.

### Coding standard on touch
- Look at the file's **first line**. If it is `// coding-standard: maintained`, the file conforms:
  skip the review and make your change.
- If the marker is absent, review the file against this document and `AGENTS.md` (structure, naming, imports,
  **no `any`**, comment density, no dead code or stray `console.log`). If it does **not** conform,
  STOP and ask before rewriting it. A rewrite must keep behavior and rendered output identical.
- Once it conforms, add the marker as the **first line**. New files start with it. In a Client
  Component it goes above `"use client"` (only comments may precede the directive).
- Never add it to JSON, CSS, Markdown, or root config files.

### Reusability without over-engineering
- **Search for an existing home first**: `components/*`, `lib/*`, `hooks/*`. Reuse it.
- If the same logic or JSX would live in **2+ files**, extract one shared piece. Never copy-paste
  markup between files.
- **Wrap multi-part Radix primitives** (Dialog, Tooltip, Popover, DropdownMenu…) into one composite
  in `components/common/` with a flat prop API. Features use the composite, never the raw parts.
- Prefer the simplest thing that works. Abstract on the **second** use, not the first.
- When you add shared code, add a row to the component index below in the same change.

### Lint, type-check & build (ask first)
Do **not** run `npm run lint`, `npx tsc`, `npm run build` or `npm run build:rc` automatically. Ask first; if declined,
skip and say they were not run. This also applies to the verify steps in `docs/design-rules.md` and
the `design-system` skill.

### Never change existing formatting
- Do not reformat code you are not changing. No Prettier is configured; match the file: double
  quotes, semicolons, trailing commas, 2 spaces.
- Keep each existing line's shape; do not wrap or join lines you only extend.
- The diff contains only the lines the change needs.

### Naming
Full variable names, never one letter or a clipped word: `(product) =>`, `(supplier) =>`, not `(p) =>`.

## Component library (reuse before you build)

**Check this index before writing a component or a raw HTML control.**

| Need | Use | Import |
|---|---|---|
| Button | `Button` (one style, no variants) | `@/components/ui` |
| Link that looks like the button | `<Link className={buttonClassName}>` | `@/components/ui` |
| Low-emphasis action that navigates | `Link` with `text-primary hover:underline` | `next/link` |
| Text input / multi-line / native select | `Input` / `Textarea` / `Select` | `@/components/ui` |
| Field label, checkbox, radio | `Label` / `Checkbox` / `Radio` | `@/components/ui` |
| Titled panel | `Card` (`<Card title description?>`) | `@/components/ui` |
| Small status label | `Badge` | `@/components/ui` |
| Inline message | `Alert` (`<Alert tone title>`; info / success / warning / error) | `@/components/ui` |
| Product tile | `ProductCard` (`<ProductCard product>`) | `@/components/product` |
| Titled product grid | `ProductGrid` (`<ProductGrid id title description products>`) | `@/components/product` |
| Site header / footer | `SiteHeader` / `SiteFooter` (rendered by the marketplace layout) | `@/components/layout` |
| Site search box | `SearchBar` (already in `SiteHeader`; one per page) | `@/components/layout/SearchBar` |
| Merge class names | `cn(...)` | `@/lib/utils` |
| Header and search content | `siteData` | `@/lib/site` |
| Environment values | `apiBaseUrl`, `envMode` | `@/lib/config` |
| Product type | `Product` | `@/types/product` |

**Never** write a raw `<input>`, `<select>`, `<textarea>`, `<label>` or `<button>` outside
`components/ui/`. Known exception to fix when touched: `components/layout/SearchBar.tsx`.

## Next.js rules

- Server Components by default. Add `"use client"` only for state, events or browser APIs, on the
  smallest component that needs it.
- Cache Components is on: cache shared data with `"use cache"` + `cacheLife`, and wrap per-request
  data in `<Suspense>` with a fallback. Read `node_modules/next/dist/docs/app/getting-started/caching.md`
  before writing data fetching.
- Use `next/image` for images and `next/link` for internal links.
- `NEXT_PUBLIC_*` values ship in the browser bundle: never put secrets there.

## Env files

Only three, all committed, **same variable names, different values**: `.env.development`
(`npm run dev`), `.env.staging` (`npm run build:rc`), `.env.production` (`npm run build`).
No `.env` / `.env.example`.

| Variable | Meaning |
|---|---|
| `NEXT_PUBLIC_ENV_MODE` | `development`, `rc` (staging) or `production` |
| `NEXT_PUBLIC_API_BASE_URL` | Backend origin. Staging and production are placeholders until the API exists |

- Read env values **only** in `lib/config.ts`; everything else imports from there.
- Add a new variable to **all three** files and to `REQUIRED_ENV` in `next.config.ts`: the build fails
  if a file is missing one.
- Personal overrides go in `.env.development.local` (gitignored). Do not use `.env.local`: it also
  overrides production builds.
- The committed files are public. A real secret never goes in them: set it on the host, without the
  `NEXT_PUBLIC_` prefix.

## Data & API

- **Every endpoint is a function in `lib/api/<domain>.ts`.** Server Components call it directly.
  Client Components never import `lib/api/*`; they use a TanStack Query hook from `hooks/`.
- Load first-view data on the server. Use TanStack Query for data that changes through interaction.
  Set it up as in `node_modules/next/dist/docs/app/guides/client-side-data-fetching/tanstack-query.md`.
- Mutation hooks stay pure: just `mutationFn`, no toast or navigation inside.
- Zustand holds client UI state only, never server data.
- **Always guard API data.** Pass the top level through `sanitize(value, 'array' | 'object')` and use
  `?.` on every nested hop after it. `sanitize` is not written yet: add it to `lib/utils.ts` with the
  first API call. It returns `[]` / `{}` when the value is missing or the wrong type.
- Customer and business data are separate. Hiding UI is not access control: the API must enforce it.

## Forms

- React Hook Form + a Zod schema from `lib/schemas/`, built from the `ui` controls. Every input has a
  `Label`, and errors sit next to their field.
- Pass the mutation's own pending state to the submit button; no separate `loading` / `error` `useState`.
- When the second form needs the same wiring, extract a shared `Form` into `components/common/` and
  add it to the index.

## Skills

- `.claude/skills/`: **`design-system`**, required for UI work.
- `.opencode/skills/`: **`frontend-design`**, **`find-skills`**. Not auto-loaded by Claude Code; read
  the `SKILL.md` when needed. If one disagrees with `docs/design-rules.md`, the design rules win.

A reusable component that is **>200 lines or feature-rich** ships its own
`.claude/skills/<name>/SKILL.md`. Read the
relevant one before using or extending that component.
