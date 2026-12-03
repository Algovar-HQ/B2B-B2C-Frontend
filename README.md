# B2B / B2C Ecommerce Frontend

Token-driven wholesale & retail ecommerce storefront built with **Next.js 16** (App Router, Turbopack, Cache Components), **React 19**, **Tailwind CSS v4**, and **shadcn/ui**.

## Quick Start

> Requires **Node.js >= 22**.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the storefront, `/components` for the live component & token reference, and `/structure` for the project structure overview.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js dev server (Turbopack) |
| `npm run build` | Build production bundle |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run verify` | Run `lint` + `typecheck` + `build` |

## Project Structure

```text
src/
  app/
    (storefront)/     # Storefront pages (/) with SiteHeader & SiteFooter
    (dev)/            # Reference pages (/components, /structure)
    layout.tsx        # Inter & Geist_Mono fonts, ThemeProvider, QueryProvider
    globals.css       # Tailwind v4 @theme inline & custom @utility mappings
  components/
    ui/               # Lowercase shadcn-compatible primitives (button, card, badge...)
    layout/           # SiteHeader, SiteFooter, ThemeToggle
    showcase/         # Design system showcase sections
  features/
    home/             # Storefront home modules (HomeSearchHero, ProductGrid, ProductCard...)
  providers/          # ThemeProvider, QueryProvider
  stores/             # Zustand client state stores
  schemas/            # Zod validation schemas
  services/           # Data fetching & API modules
  hooks/              # Reusable React hooks
  types/              # Shared TypeScript domain types
  data/               # Static sample data
  lib/                # cn() utility, env config, navigation constants
  styles/tokens.css   # Single source of truth for all colors, radii, shadows, motion, layout
docs/
  design-rules.md     # Visual, button, accessibility, and ecommerce contract
  tokens-reference.md # Token -> Tailwind utility lookup table
  architecture.md     # Folder boundaries, RSC/Client rules, state management
  adding-features.md  # Step-by-step guide to adding new features
```

## Design System Highlights

- **3 Color Families Only**: `neutral`, `primary` (`#FA6400`), `accent` (`#FF2D0D`) across both light and `.dark` themes.
- **Solid Button System**: `Button` supports `default` (solid primary), `secondary`, `outline`, `ghost`, `destructive`, and `link` with `sm` / `default` (`44px`) / `lg` / `icon` sizes and `asChild` — no gradient buttons.
- **Controlled Scale**: Tight `8px` max radii (`rounded-control` `4px`, `rounded-surface` `6px`, max `rounded-xl` `8px`), neutral-tinted shadows, `1440px` max page width (`max-w-page`), `Inter` + `Geist_Mono` typography.
- **Single Source of Truth**: Change values in [`src/styles/tokens.css`](src/styles/tokens.css) and the entire UI updates automatically.

## Documentation

- [Design Rules](docs/design-rules.md)
- [Tokens Reference](docs/tokens-reference.md)
- [Project Architecture](docs/architecture.md)
- [Adding Features](docs/adding-features.md)
