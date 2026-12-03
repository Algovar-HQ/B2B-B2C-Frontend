---
name: design-system
description: Mandatory guide for any UI, styling, layout, theme, color, typography, shadow, radius, spacing, motion, or ecommerce frontend task in this repository. Enforces the 3-color palette, solid button variants, 8px max radius, 1440px max width, and token-only styling by loading docs/design-rules.md, docs/tokens-reference.md, and src/styles/tokens.css first.
---

# Project Design System (B2B / B2C Ecommerce)

This repository is strictly token-driven. Never invent ad-hoc visual values: every color, radius, shadow, font, container width, spacing, motion timing, and z-index must come from `src/styles/tokens.css` via Tailwind utilities mapped in `src/app/globals.css`.

## Non-Negotiable Constraints

1. **Exactly 3 color families**:
   - `neutral` — structure, surfaces, text, borders, success confirmations (paired with a check icon).
   - `primary` (`#FA6400` orange) — brand identity, primary actions, active navigation, focus rings, warnings (paired with an alert icon).
   - `accent` (`#FF2D0D` red) — sale prices, discount badges, destructive actions, errors.
   - Never add green, blue, purple, or raw Tailwind color scales (`slate-*`, `zinc-*`, `gray-*`, `orange-*`, `red-*`), or hardcoded `text-white` / `bg-black` / hex codes in components.
2. **Solid button system — NO gradient buttons**:
   - Always use `Button` from `@/components/ui/button` (supports `asChild` via Radix `Slot`).
   - Core variants: `default` (solid primary orange) and `secondary` (neutral surface fill). Also allowed where functionally required: `outline`, `ghost`, `destructive`, `link`.
   - Sizes: `default` (`44px` touch target), `sm` (`36px` dense UI), `lg` (`48px`), `icon` (`44px`), `icon-sm` (`36px`).
   - Never add ad-hoc gradient buttons or custom color overrides on `Button`.
3. **Tight radii (8px max)**:
   - Controls (buttons, inputs, selects): `rounded-control` (`4px`).
   - Surfaces (cards, panels, dialogs): `rounded-surface` (`6px`).
   - Larger enclosures (search box): `rounded-xl` (`8px` absolute max).
   - `rounded-full` is strictly forbidden on buttons, badges, and cards (avatars/status dots only).
4. **Controlled elevation**:
   - Flat commerce UI. Use `shadow-surface` for cards and `shadow-overlay` for popovers/dialogs/drawers. No stacked or arbitrary shadows.
5. **Layout & typography**:
   - Max page width `1440px` via `max-w-page` (`--layout-page-max: 90rem`).
   - Headings and text only through `Title`, `Paragraph`, `Text` and `TextLink` (`docs/design-rules.md` §6).
   - Body line length capped with `max-w-prose`.
   - `Inter` (`font-sans`) for UI, `Geist_Mono` (`font-mono`) for SKUs, prices, and tabular data.
6. **Icons & primitives**:
   - Always use `lucide-react` icons instead of raw Unicode glyphs (`✓`, `!`, `i`, `→`).
   - Build interactive overlays (`Dialog`, `Select`, `Sheet`, `Tabs`, `DropdownMenu`) using Radix / shadcn primitives styled with our tokens rather than raw unstyled elements.
   - Use lowercase file names under `src/components/ui/` (`button.tsx`, `card.tsx`, `badge.tsx`).
7. **Mobile-first & responsive priority (mandatory)**:
   - Build mobile-first (`320px` baseline up to `1440px` `max-w-page`). Every new component or page must adapt cleanly to phone, tablet, and desktop with zero horizontal overflow.
   - Stack multi-button footers on narrow screens (`grid-cols-1 sm:grid-cols-2` or `flex-wrap`), add `min-w-0` on grid/flex items containing scrollable tables/code, use `minmax(min(var(--layout-product-min),100%),1fr)` for responsive card grids, keep `max-h-[90dvh] overflow-y-auto` on modals/drawers, and ensure `44px` minimum touch targets for primary controls.

## Required Workflow Before Editing UI

1. Read `docs/design-rules.md` (contract & ecommerce patterns) and `docs/tokens-reference.md` (exact utility classes).
2. Inspect `src/styles/tokens.css` before creating any new token — reuse existing semantic tokens first.
3. Inspect `src/components/ui/`, `src/components/common/` and `src/components/showcase/` for established patterns.
4. Implement mobile-first with token-backed utilities only (`bg-surface`, `text-muted-foreground`, `border-border`, `rounded-control`, `rounded-surface`, `shadow-surface`, `max-w-page`, `duration-fast`). Use `cn()` from `@/lib/utils` for conditional/merged classes.
5. Cover every state: default, hover, focus-visible, active, disabled, loading, empty, error, success — and verify `320px` / `768px` / `1440px` plus both light and `.dark` themes.
6. Verify with `npm run verify` (`npm run lint && npm run typecheck && npm run build`). Agents ask first, see `AGENTS.md`.

## Adding or Changing a Token

1. Edit primitive or semantic values in `src/styles/tokens.css` (both `:root` light and `.dark`).
2. Expose a utility in `src/app/globals.css` (`@theme inline` or `@utility`) only if a new Tailwind utility is needed.
3. Update `docs/tokens-reference.md` and `docs/design-rules.md` if rules or token names change.
4. Keep `shadcn` CLI compatibility: never reintroduce `:root` / `.dark` hex blocks directly in `src/app/globals.css`.
