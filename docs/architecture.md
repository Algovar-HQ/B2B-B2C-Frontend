# Project Architecture

**Stack:** Next.js `16.5.0` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`), React `19.3.1`, TypeScript (`strict: true`), Tailwind CSS `4.3.3`, shadcn/ui (`radix-ui` + `cva` + `cn` + `lucide-react`), TanStack Query `5`, Zustand `5`, React Hook Form `7`, Zod `4`.

---

## 1. Directory Map

```text
.opencode/skills/design-system/   # Authoritative AI design-system skill (.agents/skills symlinked)
docs/                             # Design rules, token reference, architecture & feature guide
public/                           # Static assets (/products/*.svg)
src/
  app/
    (storefront)/                 # Public storefront shell (SiteHeader + SiteFooter)
      layout.tsx
      page.tsx                    # / (Home storefront with HomeSearchHero)
    (dev)/                        # Internal design-system & architecture reference pages
      layout.tsx
      components/page.tsx         # /components
      structure/page.tsx          # /structure
    layout.tsx                    # Root layout: fonts, ThemeProvider, QueryProvider, globals.css
    globals.css                   # Tailwind v4 @theme inline, @utility rules, base layer
    loading.tsx                   # App-level loading fallback
    error.tsx                     # App-level error boundary ("use client")
    not-found.tsx                 # Branded 404 page
  components/
    ui/                           # Lowercase shadcn & token-driven primitives (button, card, badge...)
    layout/                       # SiteHeader, SiteFooter, ThemeToggle
    showcase/                     # /components visual test sections
  features/
    home/                         # Home storefront sections (HomeSearchHero, ProductGrid, ProductCard...)
  providers/                      # Client root providers (ThemeProvider, QueryProvider)
  stores/                         # Zustand client state stores (cart.store.ts)
  schemas/                        # Zod validation schemas (search.schema.ts)
  services/                       # Data loaders / API clients (homepage.ts)
  hooks/                          # Shared React hooks (use-debounce.ts)
  types/                          # Shared TypeScript domain contracts (ecommerce.ts)
  data/                           # Static fixture data (homepage.json)
  lib/                            # Pure utilities (utils.ts -> cn, navigation.ts, env.ts)
  styles/
    tokens.css                    # Single source of truth for all design tokens
```

---

## 2. Core Engineering Rules

### Routes & Route Groups (`src/app/`)
- **`src/app/` is for routing, metadata, and layout composition only.** Keep business logic, forms, and complex markup inside `src/features/` or `src/components/`.
- Use **route groups** (`(storefront)`, `(checkout)`, `(auth)`, `(dev)`) to switch page chrome cleanly without altering URLs:
  - `(storefront)` mounts the full marketplace `SiteHeader` and `SiteFooter`.
  - Future `(checkout)` and `(auth)` groups can mount minimal distraction-free headers without dragging the storefront nav or search bar along.
  - `(dev)` isolates `/components` and `/structure` from production navigation while keeping them easy to inspect.

### Server vs Client Components (Next.js 16 + Cache Components)
- Components are **Server Components by default**. Add `"use client"` only for `useState`, `useEffect`, event handlers, browser APIs, Zustand hooks, React Hook Form, or TanStack Query hooks.
- **Push `"use client"` leaves as deep as possible**: keep layout shells and product grids as Server Components and wrap only interactive leaves (e.g., `ThemeToggle`, `AddToCartButton`, `SearchBar` controls) in `"use client"`.
- **`cacheComponents: true` rule**: Dynamic request-time reads (`cookies()`, `headers()`, `searchParams`, uncached `fetch`) **must** live inside a `<Suspense>` boundary, or be explicitly cached with `"use cache"` + `cacheLife(...)`. Never read un-suspended dynamic request data directly in `RootLayout` or `SiteHeader`.

### State Management Split
1. **URL Search Params** (`?q=watch&page=2&sort=price`): Search queries, category filters, pagination, and sort order (shareable & SSR-friendly).
2. **Server / Cache State (`@tanstack/react-query` or RSC `"use cache"`)**: Catalog reads, supplier details, live inventory/pricing, order history.
3. **Client UI & Persistent Cart State (`zustand`)**: Cart drawer items, RFQ draft list, active B2B/B2C view preferences.
4. **Form State (`react-hook-form` + `zod` + `@hookform/resolvers/zod`)**: Login, checkout, RFQ forms, supplier inquiry forms.

### UI Primitives & Imports
- All components under `src/components/ui/` use **lowercase filenames** (`button.tsx`, `card.tsx`, `badge.tsx`) to match `npx shadcn add`.
- Import shared utilities and primitives via `@/*` (`@/components/ui/button` or `@/components/ui`, `@/lib/utils`, `@/types/ecommerce`).
- Prefer **direct file imports** for Client Components (`@/components/layout/ThemeToggle`) so Server Components do not accidentally pull unrelated client modules through large barrel files.
