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

# Project rules (all AI agents)

Everything below is project-owned and applies to every AI agent. Do not edit the managed Next.js
blocks above.

## What is this

The frontend of a **hybrid B2B + B2C multi-vendor marketplace** for the global market: simple retail
shopping (AliExpress-style) and structured business sourcing (Alibaba-style) on one shared catalog,
inventory and order system. Responsive web only; native apps are future scope.

Two audiences only: **customers** who buy and **businesses** who source and sell. The admin
panel is not part of this repository: never build the admin, support or warehouse staff tools from
the PRD here.

**Source:** [PRD v1.2](docs/Hybrid_B2B_B2C_Global_Market_PRD_Final_v1_2.pdf) (30 October 2026). Read the matching section before
building a feature; if it does not answer the question, ask. Do not guess requirements.

**Market:** global from launch. The Bangladesh defaults in the draft database schema do not apply here.

**UX reference:** alibaba.com. Follow its page structure, navigation and buying flows when building a page.

- If sources disagree: the PRD decides features, `docs/design-rules.md` decides visuals, alibaba.com the rest.
  Retail keeps the simple cart and guest checkout from the PRD.
- Follow the patterns only. Never copy its name, logo, product names (such as Trade Assurance), text,
  images or code.

### Current state

- Built: home page, product listing (`/search`), product page (`/products/[slug]`), quote request
  (`/rfq`; checks the request, sends nothing), auth forms (`/sign-in`, `/sign-in/code`, `/register` then
  `/register/verify?email=`, `/forgot-password` then `/reset-password?email=`; they call the backend, the rest of the plan in
  `docs/auth-api-plan.md`), business application (`/business-account`; it creates a buying or selling account, then
  the code from the email creates its company or store for review; a signed-in business account without one finishes in two
  steps; the documents are not sent: no upload endpoint), business status and details in account settings (with the currency, the time zone and a
  tax exemption), two-step sign-in (authenticator app: the second step of both sign-in forms, setup with backup codes and turning it off in settings), cart (`/cart`), checkout details (`/checkout`; checks the address, places no
  order), shared header / footer / search box, light theme only (no theme switch), design system. Reference pages for
  developers: `/components` and `/structure`.
- Built on the owner's request, following alibaba.com: `/manufacturers` (placeholder suppliers), `/worldwide`, and
  `/image-search`, `/file-search`. The last two are not in the PRD. `/file-search` only checks the input and says it is
  not available: it needs a backend service.
- Image search `/image-search`, built after alibaba.com (owner's request, 9 December 2026): a picture chosen in the header panel
  or on the page stays in the browser and opens its results; Find similar on a product opens `?product=<slug>` with that
  product in a gray box above. The header box shows the picture and its words narrow the results; the result tabs show; filters
  in a column on the left apply at once (a side panel below `lg`). No image search API exists: the results are the sample
  products, and after a reload the buyer's picture is gone, so the upload area shows again.
- AI Mode (not in the PRD), built after alibaba.com as a visitor sees it: the workspace `/ai-mode` (sidebar, ask with example
  tasks) and the page about it `/ai-mode/intro`, text in `src/data/ai-mode*.json`. Every action there opens the sign-in form
  for a visitor, as on the reference site; a signed-in user gets a notification instead, since no AI service is connected. `/ai-mode?q=` fills the ask.
- Manufacturers `/manufacturers`, built after alibaba.com: a line below the large search (its search looks in the Suppliers tab), the
  greeting, a row of cards (categories, samples, live Q&A, best rated manufacturers, the visitor and a quote request), then
  category tabs with View more, customization chips and the country above supplier cards that load while scrolling. Logos,
  regions, Verified, staff, area, live sessions and factory pictures of suppliers are sample data (`suppliers.json`, `public/logos`,
  `public/factory`). Text in `src/data/manufacturers.json`.
- Worldwide `/worldwide`, built after alibaba.com: its search looks in the Worldwide tab with Image Search only; a gray strip that
  opens a guide dialog, round country tabs (`?country=`), colored industry hub cards (a category from one country), picks of
  each category (all countries) or verified suppliers (one country), then products that load while scrolling. Built from the
  sample catalog and suppliers; text in `src/data/worldwide.json`.
- Search results `/search`, built after alibaba.com: the result tabs take the place of the header links, then chips of the
  attributes and of supplier filters, More filters in a side panel, cards with a compare box (the compare bar opens AI Mode with
  the request), recommended suppliers and numbered pages. Supplier figures on the cards are sample data; text in `src/data/search.json`.
- The cart is a cookie with product, options, quantity and whether the line is ticked. `src/services/cart.ts` resolves prices on the
  server; replace both with the API when it exists. Only ticked lines count in the totals and go to checkout.
- Cart `/cart` and its header panel, built after alibaba.com: lines by supplier and product, tick boxes, options picker, quantity,
  move to wishlist, remove with a question, and the order summary. The original price before a sale is read from the product's
  shown original price; the shipping fee says it is not available yet. Text in `src/data/cart.json` and `siteData.menus.cart`.
- The delivery country is a cookie too, set in the header with an optional postal code (its own cookie, shown again in the
  header panel). The panel lists every country of alibaba.com (`src/data/countries.json`, flags in `public/flags`);
  checkout and RFQ start with it only when it is one of our markets. It changes no price.
- **Owner's decision (7 December 2026):** the delivery panel of the header matches alibaba.com exactly, its text included
  (title, description, button and list labels). The same goes for the cart panel and the cart page (labels such as "Select all
  variations", "Subtotal excl. tax", "Remove variation"). These are the only places where its text is copied.
- Built on the owner's request with sample data: reviews, supplier figures and `/suppliers/[slug]`, lead times, certificates
  and a coupon that checkout does not take; the reorder rates and Free shipping of the product cards (`homepage.json`).
- Flash sale on the home page, built after the owner's sample (20 December 2026): a Best Deals card with a countdown and the stock left,
  then a column for each category of `flashSale.categories` (`homepage.json`; up to three, those without products in stock are left out),
  filled from the catalog (`getFlashSale()`). The stock, the units sold and the products p13 to p41 (their photos from Unsplash show real
  brands) are sample data and the countdown starts again every midnight UTC: take all of it from the API before launch, or remove it.
- Chat, built after alibaba.com (owner's request, 9 December 2026): every Chat now opens one window at the bottom right (the whole
  screen on a phone; a visitor signs in first in a dialog): the conversation on the left (header with the More menu, Go to messages
  and AI Mode; a protection notice; the product bar above the box; emoji, picture, file, call, business card, address card and
  translation tools; a full-screen box; Enter sends) and all conversations on the right. No chat endpoint exists: the account's
  sample conversations show, and what the buyer writes stays in this visit marked "Not delivered". Pin, mute, block and delete
  last for the visit; calls and address cards say they are not available. `/account/messages` checks a message and sends nothing.
- Customer area (`/account`), built on the owner's request after alibaba.com with sample data: overview, orders with details,
  invoice preview and return request, refunds, messages, quote requests, coupons, addresses, payments, tax information and
  settings (with email and phone verification by code and signed-in devices), and Sign out in its side menu. Only a signed-in user sees it: a visitor goes to `/sign-in?next=<path>` and comes back
  after signing in; when the session ends there (Sign out, Sign out everywhere, an expired session), the home page opens. Account settings load from the backend; there, only Change email and Delete account have no endpoint yet and save nothing. The overview shows the
  name, email and country of the signed-in user, and the tax form starts with that country. Orders, messages, quote requests,
  addresses, payments, coupons and tax IDs have no endpoint yet: they show sample data, and their forms check the input and
  save nothing. Buy again, the wishlist (products
  and suppliers) and the browsing history work; the last two are cookies until accounts exist.
- **Owner's standing decision (6 December 2026):** screens match alibaba.com in layout, sizes, colors and behavior. When a
  feature needs data the API does not serve yet, add sample data in `src/data/` and build it; never leave the feature out for
  missing data. The product rules below still apply: no copied Alibaba name, logo, text or images, and no invented prices,
  certificates or other claims a buyer could rely on.
- **Owner's decision (6 December 2026):** no visible difference from the alibaba.com home page is kept. The offer strip of the
  home page therefore shows a sample free-shipping offer from `src/data/homepage.json`; replace it with the real promotion from the
  API before launch.
- Help topics `/help/[topic]` (buyer help center, dispute, IP and violation reports) with sample text from `src/data/help.json`,
  linked from the Help Center menu and the footer. They send nothing.
- Not built: every other page and flow below.
- The auth pages, account settings and the signed-in state of the header (greeting and Sign out in the account panel and
  the mobile menu, no Create account; the delivery panel links to the addresses) call the backend (see Data & API). Every other page reads placeholder content from `src/data/`.
- **Owner's decision (9 December 2026):** no Route Handlers in `src/app/api/`; the browser calls the backend through
  TanStack Query hooks. Until the backend serves products, the home feed shows its first page only and the search box
  shows no suggestions while typing.
- The draft database schema is incomplete and differs from the PRD (Bangladesh-only defaults, no guest
  checkout, missing status columns). Do not copy types or rules from it without asking.

### Launch scope (P0)

| Area | What the user can do |
| --- | --- |
| Storefront | Home, category, brand and listing pages with filters and sorting; search with autocomplete; product page with variants; CMS pages (About, FAQ, Terms…) |
| Account | Register, login, password reset, email verification; profile, addresses, order history, invoices, reorder |
| Business account | Apply with company details, wait for approval; company owner / buyer sub-users |
| B2B buying | Wholesale and quantity-tier prices, MOQ, order increments, units; RFQ → quote → accept → order; PO reference; credit terms for approved companies |
| Cart and checkout | Persistent cart, guest checkout (retail only), coupons, eligible payment methods, shipping, tax and duties shown before the order is placed |
| Orders | Status and tracking, partial shipments, invoices, return / refund requests (RMA) |
| Selling | Listings, stock, fulfillment, quotes and seller-side order tasks. The PRD has little detail here: ask first |
| Global | Destination country, currency, country-specific address forms, translation-ready text (English first) |

**Later (P1), do not build unless asked:** company-specific prices and catalogs, quick order by SKU / CSV,
saved reorder lists, writing reviews, backorders / pre-orders. Two-step sign-in was built on the owner's request
(9 December 2026).

### Product rules

- **Sample data** (see Current state) is only in `src/data/`. **Owner's decision (8 December 2026):** it reads as demo data,
  with made-up but realistic names, addresses, numbers and codes, and the pages show no "Sample data" badge or notice
  that the account or a form is a sample. Never put it in JSON-LD. Replace it with the API or remove it before
  launch: made-up reviews, certificates and figures must not reach real customers. Add more only when the owner asks.
- **Never invent** a price, tax, shipping fee, credit approval or refund promise. If the data is missing,
  say so in the UI. Show conversions, duties and delivery dates as estimates unless the API says otherwise.
- The backend resolves prices and totals; the frontend only displays them. Product page, cart, checkout
  and quote must show the same resolved price.
- Customer type (retail / approved business) decides prices and features. Whether prices
  show before login or approval is configurable: follow the API, do not decide it in the UI.
- Never hardcode a country, currency, tax rate, payment method or return window: they are configured per
  market. Always show the currency clearly, and confirm the destination at checkout (not by IP alone).
- Order status, payment status and refund status are separate values.
- Use gateway-hosted or tokenized payment. Raw card data never touches our code.

## Stack

Next.js 16 (App Router, Cache Components, Turbopack) + React 19 + TypeScript, **npm**. Tailwind v4,
shadcn/ui on Radix with `class-variance-authority`, Lucide icons. ESLint flat config (`eslint.config.mjs`).
Node.js 22 or newer.

Zod validates input, React Hook Form runs the forms, TanStack Query runs every write and the reads in the
browser, Zustand holds the notifications. Use these for their jobs; do not add alternatives.

## Commands

```bash
npm run dev       # dev server, http://localhost:6001 (phones: http://<LAN IP>:6001, see allowedDevOrigins in next.config.ts)
npm run build     # production build, includes the type check
npm run build:rc  # staging build, uses .env.staging
npm run lint      # ESLint
npm run typecheck # TypeScript
npm run verify    # lint, type check and build
npm run start     # serve the production build
npm run start:rc  # serve the staging build, uses .env.staging
```

No test runner is configured. Type check alone: `npx next typegen`, then `npm run typecheck`
(without `typegen` first, `LayoutProps` / `PageProps` are unknown).

## Project structure (project rule)

Use npm. All source is in `src/`, and `@/` points to it. Put new code here; do not invent other top-level
folders. More detail: `docs/architecture.md` and `docs/adding-features.md`.

| Code | Location |
| --- | --- |
| Public storefront route (home, search, product) | `src/app/(storefront)/<route>/page.tsx` |
| Cart, with its own header bar and footer bar | `src/app/(cart)/cart/page.tsx` |
| AI Mode, full screen with its own chrome | `src/app/ai-mode/` (`(workspace)/` and `intro/`, each with its layout) |
| Sign in / register / business application route | `src/app/(auth)/<route>/page.tsx` |
| Reference page for developers | `src/app/(dev)/<route>/page.tsx` |
| Customer area route | `src/app/(storefront)/account/…` |
| Business (seller) area route | `src/app/business/…` * |
| Generic primitive, no business meaning | `src/components/ui/` |
| Composite built from `ui`, reused across features | `src/components/common/` |
| Header, footer, search box and other shared chrome | `src/components/layout/` |
| Product UI used by more than one feature | `src/components/product/` |
| Supplier UI used by more than one feature | `src/components/supplier/` |
| UI for one feature | `src/features/<feature>/` (e.g. `home/`) |
| Sections of `/components` | `src/components/showcase/` |
| Client root providers | `src/providers/` |
| Domain type shared by features | `src/types/<entity>.ts` |
| Helpers, no JSX | `src/lib/` |
| API client: fetch, session token, errors | `src/lib/api-client.ts` |
| Backend endpoint calls, one file per domain | `src/lib/api/<domain>.ts` |
| Server-only reads, cached or per user | `src/services/<domain>.ts` |
| Server Actions, for domains the backend does not serve yet | `src/lib/actions/<domain>.ts` |
| Zod schemas | `src/schemas/<domain>.schema.ts` |
| TanStack Query hooks that call the backend, one file per domain | `src/hooks/queries/use-<domain>.ts` |
| Other client hooks; hooks around a Server Action, one file per domain | `src/hooks/use-<domain>.ts` |
| Zustand stores (client state only, never server data) | `src/stores/<name>.store.ts` |
| Static placeholder content until the API exists | `src/data/` |
| Project agent skills | `.claude/skills/<name>/SKILL.md` |

\* Does not exist yet. Create it with the first real file; never commit empty folders.

Rules:

- `src/app/` is routing only: pages stay thin and pass data to components as props.
- The root layout holds only `<html>`/`<body>` and the providers. Each area owns its chrome in its own `layout.tsx`.
- Imports point one way: `app` → `features` → `product` / `supplier` / `layout` → `common` → `ui` → `hooks` / `stores` → `lib` / `types`.
  Never import one feature folder from another; move the shared part up instead.
- `src/components/ui/` uses lowercase file names and named exports, matching what `shadcn add`
  generates. Other components: one per PascalCase file, default export, folder `index.ts`.
- Do not run `shadcn add` with `--overwrite` on an existing primitive.
- Import across folders with `@/`.

## Next.js features (project rule)

This is a Next.js 16 App Router project. **If Next.js has a built-in feature for the job, use it**
before a custom solution or a new package. Open the matching page in `node_modules/next/dist/docs/`
first (search `llms.txt` there).

| Need | Use |
| --- | --- |
| Page, shared chrome, area with its own layout | `page.tsx`, `layout.tsx`, route groups |
| Loading, error and missing states | `loading.tsx` or `<Suspense>`, `error.tsx` (props `error`, `retry`), `not-found.tsx` + `notFound()` |
| Product, category or supplier page | Dynamic route (`[slug]`) + `generateStaticParams` for popular items |
| Route props | `PageProps<"/products/[slug]">`, `LayoutProps`; `await` `params` and `searchParams` |
| Search, filters, sorting, pagination | URL `searchParams` read in the page; `next/form` for the search form |
| Read data for a page | `async` Server Component |
| Shared data (catalog, categories) | `"use cache"` + `cacheLife` + `cacheTag` |
| Per-user or live data (cart, orders, account) | Uncached, inside `<Suspense>` with a fallback |
| Create, update, delete, form submit | Mutation hook in `src/hooks/queries/` that calls `lib/api`; a Server Action (`"use server"`) through a mutation hook while the backend lacks the endpoint |
| Refresh cached data after a write | `updateTag(tag)` in the action; `revalidateTag(tag, "max")` when slightly stale is fine |
| Redirect before rendering | `proxy.ts` in the project root |
| Links and navigation | `next/link`, `next/navigation` |
| Images, fonts, third-party scripts | `next/image` (`preload` only for the main hero image), `next/font`, `next/script` |
| SEO | `metadata` / `generateMetadata` (title without the site name: the root layout adds it), `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, JSON-LD on product pages |
| Heavy client-only widget | `next/dynamic` |
| Quick view modal with its own URL | Parallel + intercepting routes |

- Server Components by default. Add `"use client"` only for state, events or browser APIs, on the
  smallest component that needs it.
- Never read `cookies()`, `headers()` or `searchParams` inside `"use cache"`. Never put one user's
  data, or prices specific to one business, in a shared cache entry.
- Server Actions are public endpoints: check the user, their permission and the Zod-validated input
  inside **every** action. `proxy.ts` and layouts are not enough.
- Start independent requests together (`Promise.all`), not one after another.
- Modules that use secrets or cookies start with `import "server-only"`.

Do not use:

| Outdated or wrong here | Use instead |
| --- | --- |
| `pages/`, `getServerSideProps`, `getStaticProps` | App Router, Server Components |
| `middleware.ts` | `proxy.ts` |
| `next/router`, `next/head`, React Router | `next/navigation`, the Metadata API |
| `export const dynamic` / `revalidate` / `fetchCache`, `unstable_cache` | `"use cache"`, `<Suspense>` |
| `revalidateTag(tag)` with one argument | `updateTag(tag)` or `revalidateTag(tag, "max")` |
| `<Image priority>` | `<Image preload>` |
| `useEffect` to load data | Server Component, or TanStack Query for interactive data |
| `<img>`, or `<a>` to another page of this site | `next/image`, `next/link` (`<a href="#id">` is fine) |

## File size & single responsibility

One file = one responsibility. A source file past **~300 lines** (or a React component past **~250**)
is a smell — split it: sub-components → `src/features/<feature>/`, hooks → `src/hooks/`, helpers → `src/lib/`,
API glue → `src/lib/api/`.

## Working agreement (mandatory)

Applies to every `.ts` / `.tsx` file you touch in `src/`. The repo reaches this standard **file by file as touched**, never in one sweep.

### Coding standard on touch
- Look at the file's **first line**. If it is `// coding-standard: maintained`, the file conforms:
  skip the review and make your change.
- If the marker is absent, review the file against this document (structure, naming, imports,
  **no `any`**, comment density, no dead code or stray `console.log`). If it does **not** conform,
  STOP and ask before rewriting it. A rewrite must keep behavior and rendered output identical.
- Once it conforms, add the marker as the **first line**. New files start with it. In a Client
  Component it goes above `"use client"` (only comments may precede the directive).
- Never add it to JSON, CSS, Markdown, or root config files.

### Never write unnecessary code (mandatory)
Write only what the current task needs. This applies to every agent and every change.

- **No caller, no code:** no prop, option, variant, export, helper, type, field type, token or package
  "for later". Add it in the change that uses it. A style guide example does not count as a use.
- No wrapper, helper or component that only passes something on. No comment that repeats the code.
- When a change makes something unused (prop, export, file, data key, import), remove it in the same change.
- Before you hand over, reread the whole diff and delete everything the task works without.
- Unused code you find in files you did not write: report it, remove it only when asked.

### Reusability without over-engineering
- **Search for an existing home first**: `src/components/*`, `src/lib/*`, `src/hooks/*`. Reuse it.
- If the same logic or JSX would live in **2+ files**, extract one shared piece. Never copy-paste
  markup between files.
- **Wrap multi-part Radix primitives** (Dialog, Tooltip, Popover, DropdownMenu…) into one composite
  in `src/components/common/` with a flat prop API. Features use the composite, never the raw parts.
  The styled raw parts are in `src/components/ui/` (`dialog`, `dropdown-menu`, `popover`, `toast`, `tooltip`,
  `overlay-trigger`). Only composites and the showcase import them.
- Prefer the simplest thing that works. Abstract on the **second** use, not the first.
- When you add shared code, add a row to the component index below in the same change.

### Lint, type-check & build (ask first)
Do **not** run `npm run verify`, `npm run lint`, `npm run typecheck`, `npx tsc`, `npm run build` or
`npm run build:rc` automatically. Ask first; if declined,
skip and say they were not run. This also applies to the verify steps in `docs/` and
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
| Button | `Button` (`variant`, `size`, `isLoading`; one `default` per view) | `@/components/ui` |
| Link that looks like a button | `<Button asChild><Link href></Link></Button>` | `@/components/ui` |
| Heading | `Title` (`<Title level as?>`; `level` 1-5 is the look, `as` the tag) | `@/components/ui` |
| Block of text / styled text inside a line | `Paragraph` / `Text` (`size`, `tone`, `strong`) | `@/components/ui` |
| Low-emphasis action that navigates, link in text | `TextLink` (`<TextLink href size?>`) | `@/components/ui` |
| Text input / multi-line | `Input` / `Textarea` | `@/components/ui` |
| Choice from a list, as on alibaba.com: box with a line before its chevron, a list below that typing filters, the chosen option orange (never a native `<select>`) | `Select` (`<Select value onChange options | groups placeholder? icon? plainSelected? className? optionClassName?>`; a form field `type: "select"` renders it) | `@/components/common` |
| Field label, title of a `fieldset`, checkbox, radio | `Label` / `Legend` / `Checkbox` / `Radio` | `@/components/ui` |
| Titled panel | `Card` with `CardHeader`, `CardTitle`, `CardContent` | `@/components/ui` |
| Tabs on one page | `Tabs` with `TabsList`, `TabsTrigger`, `TabsContent` | `@/components/ui` |
| Small status label | `Badge` (`variant`: default / primary / accent / outline) | `@/components/ui` |
| Inline message | `Alert` (`<Alert tone title>`; info / success / warning / error) | `@/components/ui` |
| Product tile | `ProductCard` (`<ProductCard product supplier?>`; the whole card links to the product; square buttons on the picture: the image search of the product when it has a `category`, and Add to cart of its minimum order when in stock; tags, reorder rate or rating, free shipping; `supplier` replaces the Verified, years and country line) | `@/components/product` |
| Product cards without a heading | `ProductList` (`<ProductList products>`) | `@/components/product` |
| Side panel (filters, mobile menu) | `Sheet` (`<Sheet triggerLabel triggerIcon? title>`, or `trigger` for an own `Button`; closes on form submit or link) | `@/components/common` |
| Dialog | `Modal` (`<Modal triggerLabel title description? footer? wide?>`; `trigger` for an own `Button`, neither when code opens it with `open`; `wide`: 1190 × 620 px without padding, a larger close button, title for screen readers only; `className` / `closeClassName` for another size) | `@/components/common` |
| Slides that move on by themselves without an end, arrows on hover (always on a touch screen), dots, swipe | `Carousel` (`<Carousel className lightSlides? menu?>` with one child per slide; `menu`: 40px arrows and white dots, the banner of a header panel); `carouselArrowClassName` for other round arrows | `@/components/common` |
| Track that loops without an end (copies at both ends) | `useLoop(count, visible)` | `@/hooks/use-loop` |
| Swipe left or right on a track (touch screens) | `useSwipe(onSwipe)`: spread its handlers on the track; `onSwipe(1)` is next | `@/hooks/use-swipe` |
| Index that moves on by itself every few seconds | `useRotation(count, seconds)` | `@/hooks/use-rotation` |
| Row that scrolls sideways without a visible bar | `scrollbar-none` utility | `src/app/globals.css` |
| Row that scrolls sideways above a thin dark bar (worldwide page) | `scrollbar-line` utility | `src/app/globals.css` |
| Flag of a country code | `CountryFlag` (`<CountryFlag code className? preserveAspectRatio?>`; server only, not in the barrel: it holds every flag) | `@/components/common/CountryFlag` |
| Row of chips that scrolls sideways, with a round arrow while more is hidden | `ScrollRow` (`<ScrollRow label moreLabel className? arrowClassName?>`) | `@/components/common` |
| Question before removing something | `ConfirmDialog` (`<ConfirmDialog triggerLabel title description confirmLabel onConfirm>`; `trigger` for an own element, `open` / `onOpenChange` when code opens it, such as from a menu, `cancelLabel`, `pill`: two round buttons as in the cart) | `@/components/common` |
| Menu that picks one link, such as sorting | `DropdownMenu` (`<DropdownMenu triggerLabel items triggerClassName?>`; items: `label`, `href`, `selected`) | `@/components/common` |
| Small panel next to its trigger | `Popover` (`<Popover triggerLabel title hideTitle? className?>`) | `@/components/common` |
| Red SALE tag before a discounted product title | `SaleTag` (`<SaleTag className>`; `className` sizes it) | `@/components/common` |
| Quantity between minus and plus that follows the order rules | `QuantityStepper` (`<QuantityStepper value onChange minOrder orderIncrement pill?>`) | `@/components/common` |
| What the marketplace offers for every order | `OrderProtection` (`<OrderProtection large? paymentLogos?>`) | `@/components/product` |
| Name of an icon on hover and focus | `Tooltip` (`<Tooltip content>`; other props reach the trigger, so it can sit inside a dialog trigger); never the `title` attribute | `@/components/common` |
| Site name link | `Logo` | `@/components/layout` |
| Title row of a page in the customer area | `AccountHeading` (`<AccountHeading title />`) | `@/components/layout` |
| Site header / footer | `SiteHeader` / `SiteFooter` (rendered by the storefront layout) | `@/components/layout` |
| Header bar and footer bar of the cart page | `CartHeader` / `FooterBar` (rendered by the `(cart)` layout; `SiteFooter` ends with `FooterBar` too) | `@/components/layout` |
| Logos of payment methods and social networks by name | `brandIcons` | `@/components/layout/brandIcons` |
| One-bar header of a full-screen tool: logo, search tabs in a row, header icons | `CompactHeader` (`<CompactHeader active>`) | `@/components/layout` |
| Sign-in form for a dialog over a page that needs an account; the page stays after signing in | `SignInPrompt` (pass it from the page) | `@/features/auth` |
| An action of AI Mode: sign-in dialog for a visitor, a notification once signed in | `useAiModeAction()` (`act`, `signInOpen`, `setSignInOpen`) | `@/hooks/use-ai-mode` |
| Muted background out to the window edges, content at page width | `bleed-muted` utility | `src/app/globals.css` |
| Header search on the cart page: gray border, solid orange button | `SearchBar` with `compact plain` (in `CartHeader`) | `@/components/layout/SearchBar` |
| Site search box: rolling example searches, recent searches (three until Show more) and popular searches, image and file upload panels; a text area of up to five lines. The header one opens over the page in the layout of the large one while it has the focus (`group/search`) | `SearchBar` (already in `SiteHeader`; never add another) | `@/components/layout/SearchBar` |
| Tabs of `/search` and of the image search results in the header (AI Mode, Products, Suppliers, Worldwide) | `ResultTabs` (already in `SiteHeader`) | `@/components/layout/ResultTabs` |
| Searches remembered in this browser | `readRecentSearches()`, `saveRecentSearch(query)`, `clearRecentSearches()` | `@/lib/recentSearches` |
| Files the image and file search take | `uploadSearchKinds` | `@/schemas/sourcing.schema` |
| Dashed area to drop, paste or upload a picture (opens its results) or a file to search with | `UploadDropzone` (`<UploadDropzone kind onSearch?>`) | `@/components/layout/UploadDropzone` |
| Picture of the image search (the buyer's file or a product's picture) / open the results of a file | `useImageSearchStore`, `setSearchImage(image)` / `useImageSearch()` | `@/stores/imageSearch.store` / `@/hooks/use-sourcing` |
| List of suppliers with their figures, products and pictures (save, Chat now, Contact us) | `SupplierList` (`<SupplierList suppliers batch?>`; `batch`: more appear while scrolling; not in the barrel: its cards read the wishlist on the server) | `@/components/supplier/SupplierList` |
| List that grows while scrolling towards its end | `RevealOnScroll` (`<RevealOnScroll batch className?>` with one `<li>` per child) | `@/components/common` |
| Picture of a card that goes through the others with arrows on hover | `HoverGallery` (`<HoverGallery images text className sizes counter?>`; children lie over the picture) | `@/components/common` |
| Gray greeting strip below the large search with quick links | `WelcomeBar` (`<WelcomeBar welcome className?>`; links: `label`, `href`, `icon`) | `@/features/home` (pages compose it) |
| Three static CTA cards for the ways to use the marketplace (shop, source, sell) | `MarketplaceCta` (`<MarketplaceCta cta?>`; `label`, `title` and cards: `eyebrow`, `title`, `text`, `cta`, `image`, `imageAlt`, `href`, `reverse?`) | `@/features/home` |
| Header row whose links open full-width panels on hover (dims the page) | `MegaMenu` (`<MegaMenu label items endItems>`; items: `label`, `href?`, `icon?`, `panel?`, `compact?`) | `@/components/common` |
| Shortcuts on the right edge of the window (messages, image search with a panel, back to top after 200px); names show on hover | `SideToolbar` (on the home page) | `@/components/layout` |
| All categories: groups on the left, round tiles on the right | `CategoryBrowser` (`<CategoryBrowser groups browseLabel defaultSelected? dialog?>`) with `getCategoryGroups()` from `@/services/homepage` | `@/components/layout/menus/CategoryBrowser` |
| Gray list of category groups with chevrons (home page and its dialog) | `CategoryList` (`<CategoryList groups onSelect selected? className?>`) | `@/components/layout/menus/CategoryList` |
| Panel with an arrow below a header icon (or left of a side toolbar item), opens on click | `HoverPanel` (`<HoverPanel label trigger wide? side? flush?>`; `flush`: no padding, as the cart panel); `HoverPanelClose asChild` around a button inside closes it | `@/components/common` |
| Content of the header panels | `src/components/layout/menus/` (one panel per file; text in `siteData.menus`) | `@/components/layout/menus/<Name>Panel` |
| TanStack Query and all notifications | `QueryProvider` (already in the root layout) | `@/providers` |
| Server Action as the `mutationFn` of a hook | `callAction(action)`; a refused write throws `ActionError` | `@/lib/callAction` |
| Merge class names | `cn(...)` | `@/lib/utils` |
| API value that must be an array / object | `sanitize(value, "array" \| "object")` | `@/lib/utils` |
| Row of links with an active state (tabs, category, filter chips) | `LinkTabs` (`<LinkTabs label items chips?>`) | `@/components/common` |
| Titled block of a page | `Panel` (`<Panel title>`) | `@/components/common` |
| Postal address as text / as form fields | `AddressText` / `addressFields(markets)` with `addressShape` from `@/schemas/address.schema` | `@/components/common` |
| Path to the page | `Breadcrumb` (`<Breadcrumb items>`) | `@/components/common` |
| Empty list with a next step | `EmptyState` (`<EmptyState text href linkLabel>`) | `@/components/common` |
| Content of an `error.tsx` | `ErrorMessage` (`<ErrorMessage retry>`) | `@/components/common` |
| Content of a `not-found.tsx` | `NotFoundMessage` (`<NotFoundMessage title text href linkLabel>`) | `@/components/common` |
| Text while a `<Suspense>` loads | `LoadingText` | `@/components/common` |
| Header links, pages with the large search | `navigation` / `landingPaths` | `@/lib/navigation` |
| Header, search and footer content (an entry without `href` has no page yet) | `siteData` | `@/lib/site` |
| Checked points below the large search of one landing page | `siteData.heroNotes` by path (`HeroNote` in `SiteHeader` shows it) | `src/data/site.json` |
| Results tab a landing page searches, and its first rolling example | `siteData.search.pages` by path (`tab`, `lead?`; read by `SearchInput`) | `src/data/site.json` |
| Footer entry, link or plain text | `FooterLink` (`<FooterLink label href?>`; children replace the label) | `@/components/layout/FooterLink` |
| Logo of a payment method or social network (`simple-icons`) | `BrandIcon` (`<BrandIcon icon colored?>`) | `@/components/layout/BrandIcon` |
| Site name | `env.NEXT_PUBLIC_APP_NAME` | `@/lib/env` |
| Environment mode | `envMode` | `@/lib/config` |
| Backend origin | `apiBaseUrl` | `@/lib/config` |
| Call the backend from a hook; the session of this browser | `api` (`get`, `post`, `patch`, `delete`; refusals throw `ApiError` with `status`), `hasSession()`, `saveSession(tokens)`, `endSession()` | `@/lib/api-client` |
| Keys of the TanStack Query reads | `queryKeys` | `@/lib/queryKeys` |
| The signed-in user (`null` without a session) / their devices | `useProfile()` / `useSessions()` | `@/hooks/queries/use-account` |
| A page only the signed-in user may see (wraps the customer area layout) | `RequireSignIn` | `@/features/account` |
| Where to go after signing in (`?next=` of this site, else `/account`) | `pathAfterSignIn()` (browser only) | `@/lib/pathAfterSignIn` |
| Read everything again when a session starts or ends | `useClearReads()` | `@/hooks/queries/use-auth` |
| Company or store of the signed-in account and what it runs (`role`: buy / sell) | `useBusiness()` (`business` is `null` before it exists) | `@/hooks/queries/use-business-account` |
| QR code of a value, or of this site's address (drawn in the browser) | `QrCode` (`<QrCode value? label className>`; not in the barrel: it holds the QR library) | `@/components/common/QrCode` |
| Sign out, then the home page (account menu, header panel, mobile menu) | `SignOutButton` (`<SignOutButton className? sheetClose? stay?>`; `sheetClose` inside a `Sheet`, `stay` keeps the page) | `@/components/layout/SignOutButton` |
| **Every form** (only exceptions: see Forms) | `Form` (schema-driven, see skill `form`) | `@/components/common` |
| 6-digit code with a Send code button and a 60-second wait | `Form` field `type: "code"` with `verificationCode` | `@/schemas/fields.schema` |
| Step after a code went to `?email=`: where it went, then its form | `EmailCodeStep` (`<EmailCodeStep searchParams startHref form>`, in `<Suspense>`) | `@/features/auth` |
| Destination countries as select options | `marketOptions(markets)` | `@/lib/marketOptions` |
| Table of names and values | `AttributeTable` (`<AttributeTable title? items titleTag?>`; leave out `title` when the section above names it) | `@/components/common` |
| Stars of a rating | `Rating` (`<Rating value className?>`; `className` sizes the stars) | `@/components/common` |
| Reviews with filter and sorting | `ReviewList` (`<ReviewList productReviews? storeReviews>`) | `@/components/product` |
| Supplier with its figures / message to it or to our team | `SupplierBox` (`<SupplierBox supplier detailed?>`) / `ChatButton` (`<ChatButton contact product? pill? iconOnly? className?>`: opens the chat window, `product` goes above its box), `ChatForm` in a page | `@/components/supplier` |
| What the chat needs of a supplier or a product, without sending the whole object to the browser | `chatContact(supplier)`, `chatProduct(product)` | `@/lib/chatTopics` |
| The chat window of an area (already in the storefront and auth layouts) / open it from code | `ChatHost` (`<ChatHost signIn={<SignInPrompt />} />`) / `openChat(contact?, product?)` | `@/features/chat` / `@/stores/chat.store` |
| Bold italic Verified with a check, for a checked supplier | `VerifiedMark` | `@/components/supplier` |
| Label and amount in a summary | `AmountRow` (`<AmountRow label value>`) | `@/components/common` |
| Country name from its code | `countryName(code)` | `@/lib/countryName` |
| Amount with its currency | `formatMoney(amount, currency)` | `@/lib/formatMoney` |
| Save a product or supplier | `WishlistToggle` (`<WishlistToggle kind slug className?>`, in `<Suspense>`; not in the barrel: it is server-only) | `@/components/product/WishlistToggle` |
| Date such as "Nov 27, 2026" | `formatDate(date)` | `@/lib/formatDate` |
| "Chrome on Windows" from a user agent | `deviceName(userAgent)` | `@/lib/deviceName` |
| Order, payment and return status: labels and tabs | `orderStatusLabels`, `orderGroups`, … | `@/lib/orderStatus` |
| Quantity with its unit, such as "10 pieces" | `formatQuantity(quantity, unit)` | `@/lib/formatQuantity` |
| Average of reviews, such as "4.3" | `averageRating(reviews)` | `@/lib/averageRating` |
| Unit price and total of a quantity, until the API resolves them | `resolvePrice(tiers, quantity)` | `@/lib/resolvePrice` |
| `/search` URL from filters (or one of another results page); an attribute as its `spec` param; the image search of a product | `searchHref(search, path?)`, `specParam({ name, value })`, `similarHref(slug)` | `@/lib/searchHref` |
| Destination countries and address fields | `getMarkets()` | `@/services/markets` |
| Delivery country chosen in the header (may be missing) | `getDestination()` | `@/services/destination` |
| Options for our own cookies | `cookieOptions(days)` | `@/lib/cookieOptions` |
| Units of measure | `getUnits()` | `@/services/units` |
| Suppliers with their products | `getSuppliers({ q, category, capability })`, `getSupplier(slug)`, `getSupplierOf(productSlug)` | `@/services/suppliers` |
| Reviews of products | `getReviews(productSlugs)` | `@/services/reviews` |
| Saved products or suppliers | `getWishlist(kind)` | `@/services/wishlist` |
| Orders | `getOrders()`, `getOrder(id)` | `@/services/orders` |
| Addresses, payment methods, coupons, messages, quote requests (sample data; the profile is `useProfile()`) | `getAddresses()`, … | `@/services/account` |
| Viewed products | `getHistory()` | `@/services/history` |
| Help topics | `getHelpTopic(slug)`, `getHelpSlugs()` | `@/services/help` |
| Product type | `Product` | `@/types/product` |

**Never** write a raw `<input>`, `<select>`, `<textarea>`, `<label>`, `<button>`, `<h1>`-`<h6>` or `<p>` outside
`src/components/ui/`. Lint rejects raw headings and paragraphs. Levels and rules: `docs/design-rules.md` §6.

## Env files

Only three, all committed, **same variable names, different values**: `.env.development`
(`npm run dev`), `.env.staging` (`npm run build:rc`), `.env.production` (`npm run build`).
No `.env`. `.env.example` only lists the optional public values of `src/lib/env.ts`, which have defaults.

| Variable | Meaning |
|---|---|
| `NEXT_PUBLIC_ENV_MODE` | `development`, `rc` (staging) or `production` |
| `NEXT_PUBLIC_API_BASE_URL` | Backend origin, without `/api/v1`. The browser calls it, so the backend must allow the site's origin (CORS) |

- Read env values **only** in `src/lib/config.ts` and `src/lib/env.ts` (both public);
  everything else imports from there.
- Variables without `NEXT_PUBLIC_` are read when the server **starts**. Run a staging build with
  `npm run start:rc`, or set them on the host: plain `npm run start` uses the production values.
- Add a new variable to **all three** files and to `REQUIRED_ENV` in `next.config.ts`: the build fails
  if a file is missing one.
- `NEXT_PUBLIC_*` values ship in the browser bundle: never put secrets there.
- Personal overrides go in `.env.development.local` (gitignored). Do not use `.env.local`: it also
  overrides production builds.
- The committed files are public. A real secret never goes in them: set it on the host, without the
  `NEXT_PUBLIC_` prefix.

## Data & API

**Owner's decision (9 December 2026):** the browser calls the backend directly through TanStack Query hooks.
Never add a Route Handler in `src/app/api/` for it.

```
component → hooks/queries/use-<domain>.ts (useMutation / useQuery) → lib/api/<domain>.ts → lib/api-client.ts → backend
                          ↓ answer
               QueryProvider (MutationCache) → notification
```

| Layer | File | Job |
|---|---|---|
| Client | `src/lib/api-client.ts` | `api.get/post/patch/delete` on `apiBaseUrl` + `/api/v1`: JSON, the access token as Bearer; an expired one (`TOKEN_EXPIRED`) is renewed once with the refresh token, one renewal at a time. A refused request throws `ActionError` with the backend's message, or its field errors (`full_name` → `fullName`; an endpoint function names the others, such as `{ new_password: "password" }`). The session: `saveSession(token)`, `endSession()` |
| Endpoints | `src/lib/api/<domain>.ts` | One `<domain>Api` object, one function per endpoint. Body and answer in the backend's snake_case |
| Hooks | `src/hooks/queries/use-<domain>.ts` | One hook per endpoint. Turns form values into the body; may keep the session or update query data in `onSuccess` |
| Keys | `src/lib/queryKeys.ts` | Every query key, from the second one on |

- Components call the hooks only, never `lib/api`, `api-client`, `services` or `lib/actions`.
- The access token lives in `localStorage`, so the server does not know who is signed in. Per-user data the backend
  serves loads in the browser with a `useQuery` hook; interactive reads (infinite scroll, autocomplete, polling) too.
- The auth pages, account settings and the business application use this already. Domains the backend does not serve
  yet (the rest of the account area, cart, checkout, RFQ, wishlist…) keep a Server Action in `src/lib/actions/<domain>.ts`, called through `callAction` in
  `src/hooks/use-<domain>.ts`, and read placeholder data in `src/services/<domain>.ts` (`import "server-only"`,
  `"use cache"` for shared data). When the backend adds their endpoints, move them to the layers above and delete
  the action. Ask the owner before a service reads from the backend.
- Zustand holds client UI state only, never server data.
- **Always guard API data** with `sanitize` and `?.`, see below.
- Customer and business data are separate. Hiding UI is not access control: the API must enforce it.

### Writes and notifications (mandatory)

- **One hook per write:** `export const useSignIn = () => useMutation<FormResult, Error, SignInDetails>({ mutationFn })`.
  It may also keep the session or update TanStack Query data in `onSuccess`. No notification or navigation inside.
- A form gets the hook as `<Form mutation={useSignIn()}>`. Elsewhere call `mutate` or `mutateAsync`.
- **Notifications come from one place:** `QueryProvider` reads the answer to every write. Never call `addToast`
  in a component, hook or action, and never show the answer in an `Alert` (except a success the hook leaves to the component, see the
  last row). The answer decides:

| The hook answers | The user sees |
|---|---|
| `{ message }` (the backend's own, or a Server Action's), optionally with `link` | Success notification |
| `{}` | Nothing. Use it when the page already shows the result, such as after signing in |
| `ActionError` with a message: the backend refused, or a Server Action returned `{ error }` | Error notification |
| `ActionError` with field errors | The message below each field, no notification |
| Anything else: offline, or the request threw | Error notification with a general text |
| Any success of a hook with `meta: { showNotification: false }` in its `useMutation` | No notification: the component shows the answer (`data`) itself. Its errors still notify. Typed in `src/types/tanstack-query.d.ts` |

- A Server Action returns its errors, it does not throw them: Next.js hides the text of thrown errors in production.
  Do not call `redirect()` in an action that a hook calls: it counts as a failure. Navigate in `onSuccess`.
- Failed reads show no notification. The component that needs the data shows its own error state.
- With the second query key, put all keys in `src/lib/queryKeys.ts`.

### API and placeholder data: always `sanitize` + optional chaining (mandatory, unasked)

Apply this to every change that reads API data, and to the placeholder JSON in `src/data/` that stands in for it until the
API exists (owner's decision, 6 December 2026). The user should never have to ask for it.

- `sanitize(value, "array" | "object")` the top level before using it: `sanitize(response?.data, "array")`.
  The default is `"object"`. It returns `[]` / `{}` when the value is missing or the wrong type.
- It guards only the top level. Use `?.` on **every** nested hop after it, also on the last property before
  a method call: `order?.company?.name?.toLowerCase()`. Sanitize a nested array again before `.map`:
  `sanitize(order?.items, "array").map((item) => item?.id)`.
- Components do the same with the data their props carry: `sanitize(hubs, "array").map((hub) => hub?.country)`,
  `text?.guide?.title`. Such props are optional (`hubs?: IndustryHub[]`), so a missing value renders nothing instead of failing.

| Use it | Do not use it |
|---|---|
| In `src/services/<domain>.ts`, on what `lib/api` returned and on the placeholder JSON from `src/data/` | Form input, cookies, URL params: validate with Zod |
| On TanStack Query data in a Client Component | To hide a failed request: let it throw, `error.tsx` shows it |
| On a nested array or object of an API response or of `src/data/` | Against XSS: it does not clean HTML |
| In components, on the service data their props carry | Constants written in the code itself |

A missing price, tax or stock value stays missing: never add `?? 0`, say in the UI that it is not available.

## Forms

Build **every** form with the schema-driven `Form` from `src/components/common/`: a Zod schema plus a list of
fields. If `Form` lacks something a form needs, extend `Form`; do not build a second one.
Never hand-write form, label and error markup. **Read the skill `form` first** (`.claude/skills/form`).

- The Zod schema is in `src/schemas/` and reuses the rules in `src/schemas/fields.schema.ts`.
- The Server Action validates again with `validateForm` (`src/lib/validateForm.ts`) and returns a `FormResult`
  (`src/types/form.ts`).
- `Form` takes a mutation hook and owns the pending state; no separate `loading` / `error` `useState`.
- The only exceptions: the search box and filters, which write to the URL (`next/form`), and a single control
  without its own label or submit button, such as the cart quantity (`<form action>`). Ask before adding another.
- Keep `logging.serverFunctions: false` in `next.config.ts`: dev logs would print passwords.

## Project design system (project rule)

For **any** UI, styling, layout, theme, color, typography, radius, shadow, font,
container, spacing, motion, or frontend design work in this repository:

1. Load the `design-system` skill (`.claude/skills/design-system`) before making any design decision.
2. Read `docs/design-rules.md`, `docs/tokens-reference.md` and `src/styles/tokens.css` before editing a
   component or CSS.
3. Use only token-backed utilities. Never hardcode colors, hex values, palette names,
   pixel radii, shadows, font sizes, or container widths in components or pages.
4. Add new values as semantic tokens in `src/styles/tokens.css` (light and `.dark`), then
   map them in `src/app/globals.css` if a utility is needed. Update `docs/tokens-reference.md`.
5. Follow the review checklist in `docs/design-rules.md` §10, including states,
   accessibility, dark mode, responsive behavior, motion, and copy.
6. Keep the ecommerce constraints: wholesale palette (neutral, primary orange
   `#FA6400`, accent red `#FF2D0D`), solid buttons and never a gradient button, `text-primary-text` for orange
   text, Lucide icons instead of text glyphs, mobile first from 320px, 1440px max page width, tight radii (8px max), sticky header with search, and four tabs with a wide search on landing pages.
7. Verify with `npm run verify` (ask first).

## Skills

- `.claude/skills/`: **`design-system`**, required for UI work, and **`form`**, required for any form.
  `.agents/skills` is a symlink to this folder for other agents.
- `.opencode/skills/`: **`frontend-design`**, **`find-skills`**. If one disagrees with
  `docs/design-rules.md`, the design rules win.

A reusable component that is **>200 lines or feature-rich** ships its own
`.claude/skills/<name>/SKILL.md`. Read the relevant one before using or extending that component.
