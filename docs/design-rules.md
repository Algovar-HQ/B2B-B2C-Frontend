# Design rules (wholesale ecommerce)

This document is the contract for all UI work in this project. The AI agent loads it
through the `design-system` skill before writing or changing any UI.

## 1. Non-negotiable constraints

- **Exactly 3 color families**: neutral, primary orange `#FA6400`, accent red `#FF2D0D`. No others.
- **One button style**: gradient primary CTA. No variant/color/type zoo.
- **Max page width 1440px** (`--ds-layout-container-page: 90rem`).
- **Tight radii**: 4px controls, 6px surfaces, 8px absolute max. No pill buttons/cards.
- **Flat UI**: one subtle shadow level for cards, one for overlays. Only the three
  token-defined signature gradients (CTA, hero, promo) are allowed.
- **Change values in `styles/tokens.css` only** (breakpoints are the documented exception).

## 2. Single source of truth

Every visual value lives in `styles/tokens.css`. `app/globals.css` only maps those tokens
into Tailwind utilities. Components consume utilities; they never define visual values.

```
primitive token  ->  semantic token  ->  shadcn/Tailwind alias  ->  utility class
--ds-color-primary-600  --ds-color-primary  --primary  bg-primary
```

### Naming convention

`--ds-<category>-<item>-<variant>`

| Category | Example | Purpose |
| --- | --- | --- |
| `color` | `--ds-color-primary-600` | Raw palette, never applied directly in UI |
| `font` / `text` / `leading` / `tracking` | `--ds-font-sans`, `--ds-text-sm` | Type families, sizes, line heights, spacing |
| `radius` | `--ds-radius-md` | Corner radius scale |
| `shadow` | `--ds-shadow-lg` | Elevation scale |
| `space` / `container` / `layout` / `breakpoint` | `--ds-space-unit`, `--ds-layout-gutter` | Spacing, page width, chrome dimensions |
| `duration` / `ease` | `--ds-duration-base` | Motion timing |
| `z` | `--ds-z-modal` | Stacking layers |

### The three tiers

1. **Primitive** — raw values. Change a primitive to retheme the whole system.
2. **Semantic** — purpose (`--ds-color-muted-foreground`). Components use semantic
   tokens, never primitives. One `.dark` override block flips the theme.
3. **Compatibility** — plain names (`--background`, `--radius`, `--primary`, …) kept so
   generated shadcn components keep working. They alias semantic tokens.

## 3. The 3-color palette

| Family | Role | Never used for |
| --- | --- | --- |
| **neutral** | text, borders, surfaces, white space | primary actions |
| **primary** (orange `#FA6400`) | the one brand/action color: logo, CTA, links, focus, active tab | sale, errors |
| **accent** (red `#FF2D0D`) | the one signal color: sale price, discount badges, warning, error, promo strip | primary actions |

- Success and info reuse **primary** or **neutral** plus an icon/label. There is no
  fourth green or red family, so state is never conveyed by color alone.
- One primary action per view. Low-emphasis actions are plain text links (`text-primary`),
  not extra button styles.
- Focus uses `--ds-color-ring` (primary); borders and dividers use neutral.
- Body text contrast ≥ 4.5:1; large text ≥ 3:1. Orange is for emphasis on neutral,
  not for small body text on white.

## 4. Button rule

Use `Button` from `@/components/ui` with **no props except handlers/labels**. It has one
style: filled primary, 4px radius, 40px height, medium weight. Do not add `variant`,
`size`, color classes, or a second button component. If an action is secondary, render a
text link instead. The text or icon that opens a dialog, menu or sheet comes with the composite.

## 5. Spacing, width and layout

- All spacing is a multiple of `--ds-space-unit` (Tailwind spacing steps).
- Page width is `--ds-layout-container-page` (1440px) via `max-w-page`; gutters come
  from `--ds-layout-gutter`.
- Product grids use `--ds-layout-product-min-width` as the minimum card width; filters
  use `--ds-layout-sidebar-width`.
- Mobile first. Breakpoints are fixed values in `app/globals.css` (CSS media queries
  can't use `var()`); mirror edits in `styles/tokens.css`.
- Test at 320 / 768 / 1440. No horizontal scrolling, no dead-end mobile layouts.

## 6. Typography

- UI uses Inter through `--ds-font-sans`, code/data uses `--ds-font-mono`, headings use
  `--ds-font-heading`. No arbitrary sizes.
- Sizing scale: 28px discovery tabs (`text-2xl`), 16px search/body (`text-base`),
  20px benefit titles (`text-xl`), 14px product copy (`text-sm`).
- Prices: tabular/mono figures, strongest weight in the card; original price muted and
  struck through. Sale price uses the accent color with a "Sale" label.
- Body line length under ~80 characters (`max-w-prose`). Sentence case everywhere.
- Avoid all-caps eyebrows, decorative em dashes, and accenting a single heading word.

## 7. Radius, border and elevation

- Radius utilities: `rounded-xs/sm/md` (2–4px), `rounded-control` (4px),
  `rounded-surface` (6px), max `rounded-xl` (8px). `rounded-full` only for avatars/dots.
- Borders: `border-border` for structure, `border-border-strong` for emphasis.
- Elevation: `shadow-surface` for cards, `shadow-overlay` for popovers/dialogs.
  No stacked shadows and no soft grey decoration.
- Use `--ds-z-*` variables for stacking, never raw `z-50` guesses.

## 8. States (frequently missed)

Every interactive element defines: default, hover, focus-visible, active, disabled,
loading. Every data view defines: loading, empty, error, success.
Errors say what happened and how to fix it; they never apologize. Empty states invite
an action. The result of a write is a notification (`components/ui/toast.tsx`): top right, below the header from
`lg`, success for 5 seconds, errors for 10. `Alert` is for messages that belong to the page.
Add-to-cart must show confirmation; out-of-stock must be disabled with a
text label, not just a grey button.

## 9. Motion

- Motion answers a user action (open cart, expand filter, confirm add-to-cart). Avoid
  non-triggered animation and per-card entrance effects.
- Use `--ds-duration-fast/base` and `--ds-ease-*`. `prefers-reduced-motion` collapses
  durations to zero automatically.

## 10. Accessibility and content

- Semantic HTML before ARIA. Keyboard reachable and operable, visible focus ring, no
  keyboard traps. Icon-only controls need accessible names; inputs need labels.
- Minimum touch target 44px. No hover-only information. Never color-only meaning.
- Product cards need meaningful image alt text; price and availability in text.
- Copy: plain, sentence case, active voice, user-focused. Buttons say what happens
  ("Add to cart", not "Submit"). No lorem ipsum.

## 11. Ecommerce patterns

- Header order: promo strip, then a bar with logo, search and account links, then the category menu
  and link rows. From `lg` the bar and the links stay at the top while scrolling. Below `lg` the bar has a
  menu button, logo, sign-in and cart icons, and all links are in the menu sheet.
- Landing pages (home, manufacturers, worldwide) add four centered tabs (`AI Mode`, `Products`,
  `Manufacturers`, `Worldwide`) and a wide search below the header. The header search shows there only
  after the wide one has scrolled away: one visible search at a time.
- Search: box with a 2px primary border, image and file tools, one gradient CTA, suggestions in a
  list below the field.
- Home: benefits strip, then one row with the category list, the frequently searched tiles and the
  banner (stacked on small screens), then the product grid.
- Product images sit on `bg-media`, which stays light in dark mode.
- Product cards: image, title, price, rating, one CTA. Same structure everywhere.
- Price hierarchy: sale price (accent + label) > current price > original price (muted).
- One primary CTA per viewport; sticky add-to-cart on product detail pages.
- Search page: result tabs, quick filters as bordered chips, then a sort menu and a "More filters" sheet at
  every width. No sidebar.
- Product page: image and supplier, then price ranges, attributes and description, then a sticky panel
  with options as boxes, quantity and add to cart.
- Cart and checkout keep the same button and border language as the rest of the site.

## 12. Changing or adding a token

1. Change/add the **primitive** in `styles/tokens.css`. Keep the palette at 3 families.
2. Change/add the **semantic** token mapping to it; add both light and `.dark` values.
3. Add an alias in `@theme inline` only if a new utility is needed.
4. Update this document and the `design-system` skill if a rule changes.
5. Replace hardcoded usages with the token-backed utility.
6. Run `npm run build` and `npm run lint` (agents ask first); check light and dark themes.

## 13. shadcn/ui

Generated components are library code. Theme through tokens, not file edits; `Button`
is the intentional exception — it is project-owned and deliberately simplified. If
`shadcn init/apply` rewrites `app/globals.css`, restore the tokens import and theme
mapping and remove any reintroduced `:root`/`.dark` value blocks.

## 14. Review checklist

- [ ] Only neutral, primary and accent colors; no extra palette.
- [ ] One button component, one style, no variant props or color overrides.
- [ ] Page width ≤ 1440 via `max-w-page`; radii ≤ 8px; no pill cards/buttons.
- [ ] No hardcoded colors, radii, shadows, fonts, or container widths.
- [ ] Light and dark semantic values exist; contrast checked.
- [ ] Default/hover/focus/disabled/loading/empty/error/success states covered.
- [ ] Keyboard access, labels, alt text, reduced motion, 44px touch targets.
- [ ] Responsive at 320 / 768 / 1440 with no overflow.
- [ ] One primary CTA per view; prices and availability are textual.
- [ ] `npm run build` and `npm run lint` pass (agents ask before running them).
