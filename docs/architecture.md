# Project Architecture

**Stack:** Next.js `16.5.0` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`), React `19.3.1`, TypeScript (`strict: true`), Tailwind CSS `4.3.3`, shadcn/ui (`radix-ui` + `cva` + `cn` + `lucide-react`), TanStack Query `5`, Zustand `5`, React Hook Form `7`, Zod `4`.

---

## 1. Directory Map

```text
.claude/skills/                   # AI skills: design-system, form (.agents/skills symlinked)
docs/                             # Design rules, token reference, architecture & feature guide
public/                           # Static assets (/products/*.svg)
src/
  app/
    (storefront)/                 # Public storefront shell (SiteHeader + SiteFooter): home, search, products,
                                  # checkout, rfq, manufacturers, worldwide, sourcing tools, account
    (cart)/                       # Cart, with one header bar (no cart icon) and the gray footer bar
    (auth)/                       # Sign in, register, password reset, business application, with a plain header
    (dev)/                        # Internal design-system & architecture reference pages
      layout.tsx
      components/page.tsx         # /components
      structure/page.tsx          # /structure
    layout.tsx                    # Root layout: fonts, theme script, QueryProvider, globals.css
    globals.css                   # Tailwind v4 @theme inline, @utility rules, base layer
    loading.tsx                   # App-level loading fallback
    error.tsx                     # App-level error boundary ("use client")
    not-found.tsx                 # Branded 404 page
  components/
    ui/                           # Lowercase shadcn & token-driven primitives (button, card, badge...)
    common/                       # Composites of ui parts: Form, Modal, Sheet, Popover, Toaster...
    layout/                       # SiteHeader, SearchBar, SiteFooter, ThemeToggle...
    product/, supplier/           # Used by more than one feature
    showcase/                     # /components visual test sections
  features/
    <feature>/                    # auth, cart, checkout, home, product-detail, rfq, search...
  providers/                      # Client root provider (QueryProvider)
  stores/                         # Zustand client state stores (toast.store.ts)
  schemas/                        # Zod validation schemas (rfq.schema.ts)
  services/                       # Server-only data loaders (products.ts)
  hooks/                          # Shared React hooks; hooks around a Server Action (use-cart.ts)
    queries/                      # TanStack Query hooks that call the backend, one file per domain (use-auth.ts)
  types/                          # Shared TypeScript domain contracts (product.ts)
  data/                           # Static fixture data (homepage.json)
  lib/                            # Pure utilities (utils.ts -> cn, navigation.ts, env.ts)
    api-client.ts                 # fetch to the backend: session token, errors
    api/                          # Backend endpoints, one file per domain (auth.ts)
    actions/                      # Server Actions for domains the backend does not serve yet
  styles/
    tokens.css                    # Single source of truth for all design tokens
```

---

## 2. Core Engineering Rules

### Routes & Route Groups (`src/app/`)
- **`src/app/` is for routing, metadata, and layout composition only.** Keep business logic, forms, and complex markup inside `src/features/` or `src/components/`.
- Use **route groups** (`(storefront)`, `(auth)`, `(dev)`) to switch page chrome cleanly without altering URLs:
  - `(storefront)` mounts the full marketplace `SiteHeader` and `SiteFooter`.
  - `(auth)` mounts a minimal distraction-free header without the storefront nav or search bar.
  - `(dev)` isolates `/components` and `/structure` from production navigation while keeping them easy to inspect.

### Server vs Client Components (Next.js 16 + Cache Components)
- Components are **Server Components by default**. Add `"use client"` only for `useState`, `useEffect`, event handlers, browser APIs, Zustand hooks, React Hook Form, or TanStack Query hooks.
- **Push `"use client"` leaves as deep as possible**: keep layout shells and product grids as Server Components and wrap only interactive leaves (e.g., `ThemeToggle`, `PurchaseForm`, `SearchBar` controls) in `"use client"`.
- **`cacheComponents: true` rule**: Dynamic request-time reads (`cookies()`, `headers()`, `searchParams`, uncached `fetch`) **must** live inside a `<Suspense>` boundary, or be explicitly cached with `"use cache"` + `cacheLife(...)`. Never read un-suspended dynamic request data directly in `RootLayout` or `SiteHeader`.

### State Management Split
1. **URL Search Params** (`?q=watch&page=2&sort=price-asc`): Search queries, category filters, pagination, and sort order (shareable & SSR-friendly).
2. **Server / Cache State (`@tanstack/react-query` or RSC `"use cache"`)**: Catalog reads, supplier details, live inventory/pricing, order history.
3. **Client UI State (`zustand`)**: Notifications, view preferences. Not the cart: it is a cookie read by `src/services/cart.ts`, so prices always come from the server.
4. **Form State (`react-hook-form` + `zod` + `@hookform/resolvers/zod`)**: Every form, through the shared `Form` (skill `form`). Writes and notifications: see `AGENTS.md`.

### UI Primitives & Imports
- All components under `src/components/ui/` use **lowercase filenames** (`button.tsx`, `card.tsx`, `badge.tsx`) to match `npx shadcn add`.
- Import shared utilities and primitives via `@/*` (`@/components/ui/button` or `@/components/ui`, `@/lib/utils`, `@/types/product`).
- Prefer **direct file imports** for Client Components (`@/components/layout/ThemeToggle`) so Server Components do not accidentally pull unrelated client modules through large barrel files.
