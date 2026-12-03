---
name: design-system
description: Use for any UI, styling, layout, theme, color, typography, shadow, radius, font, container, or ecommerce frontend design work in this project. Enforces the 3-color palette, single button style, 1440px width and token-only styling by loading docs/design-rules.md and styles/tokens.css first.
---

# Project Design System (ecommerce)

This project is token-driven and deliberately restrained. Never make an ad-hoc visual
decision: every color, radius, shadow, background, font, container width, spacing,
motion and z-index value must come from `styles/tokens.css`.

## Hard constraints

- **Exactly 3 color families**: neutral, primary orange `#FA6400`, accent red
  `#FF2D0D`. No other palettes, even for status — reuse primary/accent plus
  a label or icon.
- **One button style**: gradient `Button` from `@/components/ui`, no variant or color props.
- **Signature gradients only**: `.cta-gradient`, `.hero-gradient`, `.promo-gradient`,
  each mapped to a token in `styles/tokens.css`. No other gradients.
  Secondary actions are text links.
- **Page width max 1440px** via `max-w-page`; `--ds-layout-container-page` is 90rem.
- **Tight radii**: 4px controls, 6px surfaces, 8px max. No pill buttons or cards.
- **Flat elevation**: `shadow-surface` for cards, `shadow-overlay` for overlays only.
- No hardcoded colors, hex values, palette names (`zinc-*`, `gray-*`), pixel radii,
  raw shadows, font sizes, or container widths in components or pages.
- Do not edit generated `components/ui/*` shadcn files to restyle them; change tokens.
  `button.tsx` is the project-owned, intentionally simplified exception.
- Do not reintroduce `:root` / `.dark` value blocks in `app/globals.css`.

## Required workflow

1. **Read `docs/design-rules.md` first** — it is the contract, including ecommerce
   patterns (price hierarchy, product cards, cart/checkout, filters).
2. **Read `styles/tokens.css` second** — find existing semantic tokens. Never guess names.
3. **Inspect the nearest existing component** for the established utility pattern.
4. **Design before coding**: name the semantic intent first, then the utility. If no
   semantic token exists, add one in both light and `.dark`.
5. **Implement with token-backed utilities only**: `bg-surface`, `text-muted-foreground`,
   `border-border`, `rounded-control`, `rounded-surface`, `shadow-surface`, `max-w-page`.
   Use `cn()` for conditional classes.
6. **Audit with the checklist** in `docs/design-rules.md` §14, including missed items below.
7. **Verify** with `npm run build` and `npm run lint` (ask first), and review light/dark themes.

## Things commonly missed — always check

- States: default, hover, focus-visible, active, disabled, loading, empty, error, success.
- One primary CTA per view; add-to-cart confirmation; disabled out-of-stock with a label.
- Price hierarchy: sale price (accent + "Sale" label) > current > original (muted).
- Contrast (4.5:1 body, 3:1 large); never color-only meaning; red text only for labels/badges.
- Header pattern: promo strip, sticky bar with the bordered search, link rows. Landing pages add four
  centered tabs (active one orange and underlined) and a wide search. See `docs/design-rules.md` §11.
- Keyboard access, visible focus ring, accessible names, input labels, image alt text.
- Reduced motion; 44px touch targets; no hover-only information.
- Responsive at 320 / 768 / 1440; no horizontal overflow; line length under ~80ch.
- Breakpoints are the only non-variable values (static in `app/globals.css`, mirrored
  in tokens); radii and shadows stay on the token scale.
- Copy: plain, sentence case, active voice, buttons that say what happens.

## Adding a token

Primitive → semantic (light + `.dark`) → `@theme inline` alias in `app/globals.css`
(only if a utility is needed) → update `docs/design-rules.md` → replace hardcoded usages.

If `shadcn init/apply` rewrites `app/globals.css`, restore the tokens import and theme
mapping described in `docs/design-rules.md` §13.
