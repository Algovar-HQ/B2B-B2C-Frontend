# B2B / B2C Ecommerce Frontend

Token-driven wholesale & retail ecommerce storefront built with **Next.js 16** (App Router, Turbopack, Cache Components), **React 19**, **Tailwind CSS v4**, and **shadcn/ui**.

## Quick Start

> Requires **Node.js >= 22**.

```bash
cp .env.example .env.local   # optional: customize public env vars
npm install
npm run dev
```

Open:
- [http://localhost:3000](http://localhost:3000) — storefront homepage
- [http://localhost:3000/components](http://localhost:3000/components) — live design tokens, button variants, ecommerce patterns & light/dark tester
- [http://localhost:3000/structure](http://localhost:3000/structure) — project architecture overview

## Tech Stack (Pre-Installed)

Use the libraries already configured in the repo instead of installing duplicates:

| Purpose | Library | Where Configured |
| --- | --- | --- |
| Framework & Routing | Next.js `16.5.0` (`cacheComponents`, `partialPrefetching`) | `next.config.ts` |
| Styling & Tokens | Tailwind CSS `4.3.3` + `tw-animate-css` + `cn` | `src/styles/tokens.css`, `src/app/globals.css`, `src/lib/utils.ts` |
| UI & Icons | `radix-ui`, `class-variance-authority`, `lucide-react` | `src/components/ui/` |
| Server / Cache State | `@tanstack/react-query` | `src/providers/query-provider.tsx` |
| Client Store | `zustand` | `src/stores/cart.store.ts` |
| Forms & Validation | `react-hook-form`, `@hookform/resolvers`, `zod` | `src/schemas/`, `src/lib/env.ts` |

## Environment Variables

Public environment variables are validated with Zod in [`src/lib/env.ts`](src/lib/env.ts):

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_APP_NAME` | No | `"B2B / B2C"` | Brand label rendered in the storefront header |
| `NEXT_PUBLIC_API_URL` | No | — | Backend API base URL when connecting services |

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js dev server (Turbopack) |
| `npm run build` | Build production bundle |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run verify` | Run `lint` + `typecheck` + `build` (run before committing) |

## Project Structure

```text
src/
  app/
    (storefront)/     # Storefront pages (/) with SiteHeader & SiteFooter
    (dev)/            # Internal reference pages (/components, /structure)
    layout.tsx        # Inter & Geist_Mono fonts, ThemeProvider, QueryProvider
    globals.css       # Tailwind v4 @theme inline & custom @utility mappings
  components/
    ui/               # Lowercase shadcn-compatible primitives (button, card, badge, dialog, tabs...)
    layout/           # SiteHeader, SiteFooter, ThemeToggle
    showcase/         # /components visual design-system & ecommerce reference sections
  features/
    home/             # Storefront home modules (HomeSearchHero, ProductGrid, ProductCard...)
  providers/          # ThemeProvider, QueryProvider
  stores/             # Zustand client state stores
  schemas/            # Zod validation schemas
  services/           # Data fetching & API modules
  hooks/              # Reusable React hooks
  types/              # Shared TypeScript domain types
  data/               # Static sample data
  lib/                # cn() utility, Zod env config, navigation constants
  styles/tokens.css   # Single source of truth for colors, radii, shadows, motion, layout
docs/
  design-rules.md     # Visual, button, responsive, accessibility & ecommerce contract
  tokens-reference.md # Token -> Tailwind utility lookup table
  architecture.md     # Folder boundaries, RSC/Client rules, state management
  adding-features.md  # Step-by-step guide to adding new features
```

## Core Engineering & Design Rules

- **Mobile-first & responsive priority**: Design from `320px` upward (`320px` / `768px` / `1440px`) with zero horizontal overflow, `44px` touch targets, `min-w-0` around scroll wrappers, and stacked action buttons on small screens (`grid-cols-1 sm:grid-cols-2`).
- **3 color families only**: `neutral`, `primary` (`#FA6400`), `accent` (`#FF2D0D`) across both light and `.dark` themes. Never hardcode hex values, palette classes (`gray-*`, `slate-*`), or `text-white`.
- **Solid button system**: `Button` supports `default` (solid primary), `secondary`, `outline`, `ghost`, `destructive`, and `link` with `sm` / `default` (`44px`) / `lg` / `icon` sizes and `asChild` — no gradient buttons.
- **Controlled geometry & elevation**: Tight `8px` max radii (`rounded-control` `4px`, `rounded-surface` `6px`, max `rounded-xl` `8px`), neutral-tinted shadows (`shadow-surface`, `shadow-overlay`), `1440px` max page width (`max-w-page`), `Inter` + `Geist_Mono` typography, and `lucide-react` icons.
- **Server Components by default**: Keep `"use client"` on interactive leaves only. With `cacheComponents: true` enabled in `next.config.ts`, wrap dynamic request reads (`cookies`, `headers`, `searchParams`, uncached fetches) in `<Suspense>` or cache explicitly with `"use cache"`.

## Common Tasks

- **Change brand colors, radii, shadows, or widths:** Edit [`src/styles/tokens.css`](src/styles/tokens.css) (in both `:root` and `.dark`), then preview on `/components`.
- **Add a new Radix UI component (e.g., `sheet`, `select`, `dropdown-menu`):** Run `npx shadcn@latest add <component>` and verify [`src/app/globals.css`](src/app/globals.css) still imports `../styles/tokens.css` without raw `:root`/`.dark` hex blocks.
- **Add a new ecommerce feature:** Follow [`docs/adding-features.md`](docs/adding-features.md) (`schemas/` → `services/` → `stores/` → `features/<name>/` → `app/(storefront)/`) and run `npm run verify`.

## AI Assistant Setup

This repository includes shared rules for AI coding assistants in [`AGENTS.md`](AGENTS.md) and the project `design-system` skill in [`.opencode/skills/design-system/SKILL.md`](.opencode/skills/design-system/SKILL.md) (symlinked at `.agents/skills/design-system`). Agents automatically load these constraints before modifying UI or routes.

## Documentation

- [Design Rules](docs/design-rules.md)
- [Tokens Reference](docs/tokens-reference.md)
- [Project Architecture](docs/architecture.md)
- [Adding Features](docs/adding-features.md)
