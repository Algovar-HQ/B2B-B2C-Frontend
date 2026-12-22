# Design Rules (B2B / B2C Ecommerce)

This document is the visual and component contract for all frontend work in this repository. Load `design-system` skill (`.claude/skills/design-system/SKILL.md`), check [tokens-reference.md](tokens-reference.md), and inspect [src/styles/tokens.css](../src/styles/tokens.css) before editing UI.

---

## 1. Non-Negotiable Constraints

- **Exactly 3 color families**: `neutral`, `primary` (orange `#FA6400`), `accent` (red `#FF2D0D`). No extra palettes (`slate-*`, `gray-*`, `green-*`, `blue-*`, or hardcoded `text-white` / hex values).
- **Solid button hierarchy (no gradient buttons)**: Primary solid (`default`) and neutral `secondary` are the everyday actions, plus constrained `outline`, `ghost`, `destructive`, and `link` variants. Never apply gradients to buttons.
- **Max page width `1440px`**: Controlled by `--layout-page-max: 90rem` via `max-w-page`.
- **Tight radii (`8px` max)**: `4px` controls (`rounded-control`), `6px` surfaces (`rounded-surface`), `8px` max (`rounded-xl`). `rounded-full` is reserved strictly for avatars and status dots — never buttons, badges, or cards.
- **Controlled elevation**: Neutral-tinted shadows (`rgb(17 17 17 / ...)`). Only `shadow-surface` (cards) and `shadow-overlay` (popovers/drawers/dialogs).
- **Single source of truth**: Edit visual values only in `src/styles/tokens.css` (breakpoints in `src/app/globals.css` are the only CSS media-query exception).

---

## 2. Two-Tier Token Architecture

```text
Primitive (--palette-*)  ->  Semantic (:root & .dark)  ->  Tailwind Utility (@theme inline)
--palette-primary-600        --primary                    bg-primary / text-primary
```

1. **Primitives (`--palette-*`)** in `src/styles/tokens.css`: Raw hex colors, radius stops, shadow scales, layout measurements, motion durations, and z-index levels. Never referenced directly in JSX.
2. **Semantics (`:root` and `.dark`)** in `src/styles/tokens.css`: Purpose-driven names (`--background`, `--surface`, `--primary`, `--accent`, `--border`, `--radius-control`, etc.) mapped directly to Tailwind utilities in `src/app/globals.css`.

See [tokens-reference.md](tokens-reference.md) for the complete token-to-utility table.

---

## 3. The 3-Color Palette & Semantic Rules

| Family | Light / Dark Role | Used For | Never Used For |
| --- | --- | --- | --- |
| **neutral** | Ink, whitespace, surfaces, borders | Text, cards, inputs, secondary buttons, confirmation/success (`neutral-900` + check icon) | Primary CTAs, sale prices, errors |
| **primary** (`#FA6400`) | Brand identity & main action | Solid primary buttons, active tabs, focus rings, brand marks, warnings (`primary` + alert icon) | Errors, destructive actions, sale tags |
| **accent** (`#FF2D0D`) | Signal & urgency | Sale prices, discount badges, destructive buttons, form/system errors | Primary CTAs, passive decoration |

### Accessibility & Contrast Rules
- **Body text**: minimum `4.5:1` contrast; **large/bold UI text & icons**: minimum `3:1`.
- **Orange links & small text**: `#FA6400` (`--palette-primary-600`) has `3.05:1` contrast against white (valid for large/bold UI and borders, insufficient for small body copy). Use `text-primary-text` (`#CC4900`, **`4.65:1`** contrast on white in light mode; `#FFA76B` in dark mode) for inline text links and small emphasis labels.
- **Status clarity without extra colors**: Never use orange for "Success" (users read orange as warning). Pair **neutral** + `CheckCircle2` for success/info, **primary orange** + `AlertTriangle` for warning, and **accent red** + `AlertCircle` for errors.
- **No color-only meaning**: Every state or discount must pair color with an icon or explicit label (`"Sale"`, `"40% off"`, `"Out of stock"`).

---

## 4. Button Rules (Solid Primary & Secondary First)

Import `Button` from `@/components/ui/button` (or `@/components/ui`). Never build custom clickable `<div className="cta-...">` or duplicate button classes.

| Variant | Appearance | When to Use |
| --- | --- | --- |
| `default` *(Primary)* | Solid `bg-primary text-primary-foreground`, hover `bg-primary-hover` | **One primary CTA per view/card** (*Search, Add to cart, Checkout, Place order*) |
| `secondary` | Neutral fill `bg-secondary text-secondary-foreground border border-border` | Secondary actions (*Request quote, Save for later, View supplier*) |
| `outline` | Bordered `border-border-strong bg-surface hover:bg-muted` | Filters, pagination, cancel actions, quantity controls |
| `ghost` | Transparent, hover `bg-muted` | Modal close `X`, header utility buttons, table icon actions |
| `destructive` | Solid `bg-destructive text-destructive-foreground` (`#E62500`, `4.54:1`) | Irreversible actions (*Remove item, Delete address, Cancel order*) |
| `link` | `text-primary-text hover:underline` | Inline action styled like a link |
| `cta` | Solid `bg-cta` (`#FF6600`), fully rounded | *Create account* in the header only |
| `deep` | Solid `bg-action-deep` (`#d64000`), fully rounded | The cart: *Go to cart* in its panel, *Check out*, and the confirm buttons of its dialogs and option picker |
| `picture` | White `bg-surface` with `shadow-surface`, hover `bg-primary text-primary-foreground` | Square 44px buttons on the picture of a product card (image search, Add to cart) |
| `search` | Gradient `--surface-search-button` with `shadow-search-button` inside, no border, fully rounded | Submit of the header search; on the page about AI Mode, *Get started* and *Send* |

**Header exception (owner's decision, 6 December 2026):** the header and the large search follow the alibaba.com structure: the `cta` and `search` buttons, the `--surface-search` gradient border with `rounded-search` (20px), the `--surface-landing` background, and the hover panels of the header (`MegaMenu`, `HoverPanel`, `src/components/layout/menus/`) with their `menu-*` colors, `rounded-popup`, `shadow-popup` and the `backdrop-menu` below them. The delivery panel (`Destination`) copies its country box too: a `border-delivery-select` frame with flags, Suggested and All countries/regions groups in a `shadow-select-menu` list. Nowhere else, except the home page (see **Home** in §9). The tabs and popular searches of the large search are specified under **Discovery hero**.

### Sizes & Link Composition
- **`default` (`min-h-11`, 44px)**: Standard accessible touch target across desktop & mobile.
- **`sm` (`min-h-9`, 36px)**: Compact actions inside dense tables or product cards.
- **`md` (`min-h-9`, 36px, `14px` text)**: Account action in the header bar (*Create account*).
- **`lg` (`min-h-12`, 48px)**: High-emphasis checkout/hero CTAs.
- **`icon` (`size-11`, 44px)** / **`icon-sm` (`size-9`, 36px)** / **`icon-xs` (`size-7`, 28px)**: Square icon-only buttons (must include `aria-label`); `icon-xs` is for the picture buttons of compact cards such as carousel items.
- **`asChild`**: Use `<Button asChild><Link href="...">...</Link></Button>` instead of exporting raw class strings.
- **`isLoading`**: Disables the button, sets `aria-busy`, and renders a spinner icon.
- The text or icon that opens a dialog, menu, popover or sheet comes with the composite in `src/components/common/`.

---

## 5. Spacing, Layout & Mobile-First Priority

- **Mobile-first by default**: Every new component, section, modal, and data view must be designed mobile-first (`320px` upward) and verified at **`320px`**, **`768px`**, and **`1440px`** with **zero horizontal page overflow**.
- Base spacing unit: `--space-unit: 0.25rem` (`4px` Tailwind scale).
- Page container: `mx-auto w-full max-w-page px-4 sm:px-6` (`1440px` max).
- Product grids: `grid-cols-[repeat(auto-fill,minmax(min(var(--layout-product-min),100%),1fr))]` (`224px` min card width, safely clamping at `< 224px` viewports).
- Responsive rules for components:
  - Always put `min-w-0` on grid/flex parents containing `overflow-x-auto` tables or `<pre>` blocks so they scroll internally instead of widening the page.
  - Stack multi-button rows/footers on mobile (`grid-cols-1 sm:grid-cols-2` or `flex-wrap`) so buttons with `whitespace-nowrap` never clip on `320px`.
  - Constrain modal/drawer bodies (`max-h-[90dvh] overflow-y-auto`) so short mobile viewports can always reach submit buttons.
  - Wrap wide data tables inside `overflow-x-auto`.
- Breakpoints: `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`), `2xl` (`1536px`).

---

## 6. Typography

All text goes through `src/components/ui/typography.tsx`: `Title`, `Paragraph`, `Text`, `TextLink`. Raw `<h1>`-`<h6>` and `<p>` are lint errors.

| `Title` level | Size | Use |
| --- | --- | --- |
| 1 | `24px` | Page title |
| 2 | `20px` | Section of a page, product name on its page |
| 3 | `18px` | Card, dialog, form section |
| 4 | `16px` | Panel inside a section, footer column |
| 5 | `14px` | Small list, product card |

- **Level is the look, `as` is the tag.** One `h1` per page and no skipped heading tags: `<Title level={4} as="h2">`. `as="p"` when it is not a heading of the page, as in an `Alert`.
- **`Paragraph`** is `14px`, `16px` with `size="base"` (product card prices), or `12px` with `size="xs"`. **`Text`** and **`TextLink`** take the size of their parent unless `size` is set. `size="xl"` is for large prices only. `<Text as="dt">` and `<Text as="dd">` in a list of names and values.
- **`tone`**: `muted` for secondary text, `subtle` for the least important, `accent` for errors and sale, `primary` for highlights. Without it, the color of the parent. `strong` is the only emphasis.
- **`className` is for spacing and layout**, `font-mono` and `line-through`. Never set a size or color there. `font-normal` only where bold would compete, as in the name on a product card.
- **Not through these components:** controls and their labels (`Button`, `Label`, `Legend`, `Badge`), the logo, navigation links and tabs, table cells. A container may set `text-xs` / `text-sm` and a text color token for everything inside it.
- **UI font**: `Inter` via `font-sans` (`--font-inter` loaded in root layout).
- **Mono font**: `Geist_Mono` via `font-mono` for prices, MOQs, order IDs, SKU codes, and code snippets. Use `tabular-nums` on aligned prices/tables.
- **Body prose**: Keep readable line length with `max-w-prose` (`65ch`).
- **Copy style**: Sentence case, active voice, clear verbs (*"Add to cart"*, not *"Submit"*). No lorem ipsum.

---

## 7. Radius, Borders, Elevation & Z-Index

- **Radii**: `rounded-xs` (`2px`), `rounded-sm` (`3px`), `rounded-md` / `rounded-control` (`4px`), `rounded-lg` / `rounded-surface` (`6px`), `rounded-xl` (`8px` cap). `rounded-2xl` is capped at `8px`. Never use `rounded-full` on buttons, badges, or cards.
- **Borders**: `border-border` for card/section dividers; `border-border-strong` for interactive inputs/hover states.
- **Shadows**: `shadow-surface` for cards; `shadow-overlay` for popovers/modals/drawers.
- **Z-index**: Use semantic utilities `z-dropdown`, `z-sticky`, `z-overlay`, `z-modal`, `z-toast`, `z-tooltip` instead of arbitrary `z-50` guesses.

---

## 8. States, Motion & Accessibility

- **Interactive states**: Every button, link, input, and card trigger must visibly style `default`, `hover`, `focus-visible`, `active`, `disabled`, and `loading` / `aria-invalid`.
- **Data view states**: Every data block defines `loading`, `empty` (with next action), `error` (explaining what happened + how to retry, never apologizing), and `success`.
- **Result of a write**: a notification (`src/components/ui/toast.tsx`): top right corner of the window, over the header, success for 5 seconds, errors for 10. `Alert` is for messages that belong to the page. Add-to-cart must show confirmation.
- **Motion**: Use `duration-fast` (`120ms`), `duration-base` (`200ms`), or `duration-slow` (`320ms`) with `ease-standard` / `ease-out`. Avoid decorative entrance animations on every card. `prefers-reduced-motion: reduce` collapses motion automatically.
- **Accessibility**: Semantic HTML first (`<button>`, `<a>`, `<nav>`, `<main>`), explicit `<label>` for inputs, descriptive `alt` on product images, `44px` minimum touch targets on primary interactive elements, and `lucide-react` icons with `aria-hidden="true"` when paired with text (or `aria-label` when standalone).

---

## 9. Ecommerce Patterns

- **Header**: Promo strip (using `promo-gradient text-promo-foreground`), a bar with brand, compact search, account links and theme switcher, then the category menu and link rows. From `lg` the bar and the links stay at the top while scrolling. Below `lg` the bar has a menu button, brand, sign-in and cart icons; all links and the theme switcher are in the menu sheet.
- **AI Mode** (alibaba.com look, owner's decision of 6 December 2026): the AI Mode tab above the large search shows its dark note on hover and focus. `/ai-mode` is full screen under `CompactHeader` without the footer: a `bg-sidebar` column (new chat, history, settings; it narrows to icons), and a start screen whose heading and ask (`rounded-prompt`, `border-ai-prompt-border`, `shadow-prompt`, a soft glow below) stay at the top while chips of example tasks and their prompts or picture cards scroll under them; a pick fills the ask. `/ai-mode/intro` is a long page on `bg-ai-intro` with `text-intro-*` titles: a large line whose word changes with a fan of task cards, a small ask fixed at the bottom of the window, an orange panel with three stages, tasks that open in turn, a carousel and an orange end with the ask. For visitors every action opens the sign-in form.
- **Manufacturers** (alibaba.com look, owner's decision): three checked points below the large search; a 100px greeting strip; a row of four white `rounded-xl` cards 400px high on `bleed-muted` (categories with round pictures, two cards of picture tiles, best rated manufacturers, the visitor and a quote request); a white card with category tabs (the open one bold with a 3px dark line) above round gray customization chips (a chosen one white with a dark border) and the country menu; supplier cards with save, Chat now and Contact us at the top right, then rating and capabilities, three products and a picture gallery. On a phone View more shows only its arrow, the chips and the country menu stack, and the card buttons wrap; the card takes two columns from `sm` and three from `lg`.
- **Search results** (alibaba.com look, owner's decision): on `/search` the header has no link row; `ResultTabs` take its place (20px, the open tab dark with a 4px line, the others `text-subtle`). Below: the title with `--surface-search-button` text and Details, rows of round 32px chips (a chosen chip comes first with a 2px dark border and a cross), More filters as a round outline button opening the side panel, five cards a row (`rounded-popup`) on `--surface-result-card` with the words of the search in bold and supplier figures rolling at the bottom, a dark compare bar, recommended suppliers and round page numbers.
- **Worldwide** (alibaba.com look, owner's decision): the large search has Image Search only and looks in the Worldwide tab; an 80px gray strip (title, round arrow, three points) that opens a 1000px guide dialog anywhere on it; round 56px country tabs with flags and 14px names (the open one bold with a 2px dark line); 28px section titles; rows of colored hub cards (`--hub-*`: title, flag and product count with a round arrow, then three tiles: the products and, in the places left, a dashed Explore now tile) and gray pick cards that scroll above a 2px dark bar (`scrollbar-line`); verified supplier cards (`rounded-menu-media`) for one country; the product feed on a gray band, five a row, with the supplier's flag. Below `lg` the strip's points stack (one a line on a phone, without the dividing lines), hub cards narrow to 85% of the window and the gaps between sections shrink.
- **Discovery hero**: Landing pages (home, manufacturers, worldwide) add four tabs (`AI Mode`, `Products`, `Manufacturers`, `Worldwide`) and a wide search below the header, in an area only as high as its content (24px above and 12px below, from `sm` 32px above and 40px below), on the plain off-white `--surface-landing` (no shapes, no headline above the tabs; owner's decision of 12 December 2026). The tabs sit in one white `bg-surface` pill bar with a 1px `border-border-strong` line, 4px padding and 4px between the tabs, without a shadow; each tab is a 44px pill without a border of its own, and all but AI Mode lead with a Lucide icon. The open tab is flat solid `bg-primary` and no tab has a shadow; the others are `text-foreground` and take a `bg-muted` fill on hover. AI Mode has no icon: it stands out as glossy glass (`bg-glass`): the search gradient under a white highlight on its top half and a soft light inside, with a sheen that sweeps across every 3.5s; bold `text-primary-foreground`, fading to 90% on hover, with a gradient divider after it (`line-flow`), and still shows its note. The search box keeps its gradient border and has no shadow. All motion stops under `prefers-reduced-motion`. The background of the hero (`--surface-landing`) reaches up behind the header: until the page scrolls or a menu opens, the header is transparent (`bg-transparent`, no blur, no line below) and the hero shows through it; once scrolled, it is solid `bg-surface` with its line. The header search shows there only after the wide one has scrolled away: one visible search at a time. Never on checkout or auth pages. On a phone the tabs are 44px high and scroll sideways out to the window edges with the open tab in view, and the search tools are icons on one line with the Search button.
- **Search**: Box with a 2px gradient border, image and file tools, one solid CTA, suggestions in a list below the field. On focus a panel below it shows recent searches (three until Show more) and popular searches as chips that wrap; suggestions start at the first letter, and an arrow-picked one stays in the field. The header search opens over the page in the layout of the large one while it has the focus, and closes after a search.
- **Image search** (alibaba.com look, owner's decision): without a picture, the upload panel of the header as a card in the middle. With one, the picture sits at the start of the header box (22px) with a placeholder in place of the rolling examples, the result tabs show, a 320px column of filters (20px title, 16px group titles, a box applies at once, price and minimum order with a round OK) beside a 20px title and four cards a row (three below `xl`, two on a phone), then the page numbers. Below `lg` the column becomes a Filters button with the side panel. A product's own search starts with it in a gray `rounded-popup` box (160px picture, 24px price, Chat now on the right).
- **Home** (alibaba.com look, owner's decision of 6 December 2026): a gray welcome strip (`bleed-muted`) with quick links; one row with the category list (a click opens every category in a wide `Modal`), two cards at a time that loop (browsing history, keep looking for, frequent searches) and the banner `Carousel`; an offer strip (`--surface-home-promo`); the flash sale (owner's sample of 20 December 2026), four white `rounded-xl` cards with round arrows beside their titles that turn the pages: the deals card, 1.5 times as wide (250px picture with the discount pill, red price, countdown on `bg-accent` with dark boxes, stock bar in the search gradient), and three columns, one a category, of five products with an 80px picture, two cards a row from `md` and one on a phone; after it, three static `MarketplaceCta` cards show the ways to use the marketplace — shop the catalog, request a quote and open a store — all on `bg-surface` with `border-border`: an uppercase eyebrow, a bold headline, a muted line, an orange action label with an arrow and a picture on either side. This section is a plain grid: no carousel, dots, arrows or swipe; then the product feed on a gray band, five columns, loading page by page until it says the list ends. From `lg` the content is never narrower than 1200px: a smaller window scrolls sideways, as on alibaba.com (the only page allowed to). The category dialog uses the same gray list with chevrons as the page. The offer strip shows a sample free-shipping offer (owner's decision). The two other carousels (discovery cards and banner) loop forward without an end and slide in `duration-slide` (500ms); on a touch screen they move with a swipe and their arrows stay visible. The banner stays light in the dark theme (`bg-home-banner-deal` for its orange slides). Below the feed, a line says the recommendations end, with *Browse all products*; without products the band says so instead. The `SideToolbar` sits on the right edge from `lg`, slides in from it when the page opens (`enter-from-right`), widens smoothly to the left to show its names on hover or focus, and opens and closes the row of *back to top* smoothly; its image search item opens a panel on the left. Below `lg` the category list hides (it is in the header menu) and the cards and banner stack. Pills, round buttons and `shadow-float` are allowed on this page as on the header.
- **Search page**: Result tabs, quick filters as bordered chips, then a sort menu and a "More filters" sheet at every width. No sidebar.
- **Product page** (alibaba.com look, owner's decision): three columns from `lg` (425 / 460 / 283 of 1200px; two from `md`). Left, staying in view: 70px thumbnails with a dark border on the open one and a round arrow, the image with round white 32px buttons, then the supplier on `bg-surface-muted` with four figures and a supplier check. Middle, a white card with `shadow-card`: a sale strip (`--surface-sale-banner`, red SALE tag) when discounted, an 18px title with stars and sales, the red `bg-sale` badge, prices of each quantity in `text-price` (26px bold), the coupon line on `bg-offer` that opens the coupons, options as 64px pictures or boxes (the chosen one with a 2px dark border), round 32px quantity buttons, customization, key attributes in three columns, a short summary and a link to AI Mode. Right: shipping, the subtotal, order protection and round 48px buttons (add to cart in `cta`). Below, at the full width without a side panel (owner's decision of 20 December 2026): a row of products with round arrows, tabs with a 4px dark line (Service, Attributes, Reviews, Supplier, Description; the pictures of the description two a row from `lg`), reviews with tab lines, a 48px average and pill filters, the supplier on `bg-muted` with a white overview (six figures in one row with lines between them from `xl`) and two round 44px buttons, 192px wide from `sm`: the profile in `deep`, more products outlined; then more products and related searches.
- **Customer area** (`/account`): Side menu from `lg`, a menu panel below it. The header shows sign in and the main account links on hover. Overview with order counters, the newest orders, messages, quotes and all features. Orders have status tabs and a search above cards with the items, the total and the actions that fit the status. The order page shows the stages with their dates, items, shipments with tracking, amounts, payments and the address. Order status, payment status and return status are separate badges.
- **Business application** (`/business-account`): Picture with one short text on the left from `lg`, the form on the right. Three steps: how to reach the company and the password of the new account, then its numbers, contact person and documents (this creates the account), then the code from the email, which sends the application. The dial code and the names of the numbers follow the country. Offers by email are off until the applicant turns them on.
- **Product images** sit on `bg-media`, which stays light in dark mode.
- **Product Cards** (owner's design of 12 December 2026, its colors mapped to the palette): `rounded-control`, 8px padding, `shadow-surface`, the title underlined on hover; `compact` suits narrow rows such as carousels: 28px picture buttons, a system accent-red two-line 11px offer badge in the top-right of the picture, hidden when out of stock; MOQ stays in the card details with the sold count (12px in compact cards so both fit on one line), a dark overlay with centred white *Out of stock* text when out of stock, a non-wrapping 14px price, and no SALE tag, sold count or free-shipping line. Otherwise a square picture with 36px `picture` buttons at the bottom: image search on the left, Add to cart (minimum order, first option values) on the right when in stock. A 2-line 14px title led by the SALE tag when discounted and a dark *Buy 1* tag when the minimum order is 1; then the 12px reorder rate with a check, or else the stars and review count; a compact 16px semibold price row with the struck original price and the discount in `text-accent-solid` beside it; 12px MOQ with sales, *Free shipping* with a truck icon, and at the bottom the supplier line: `VerifiedMark` · years · country. Secondary facts stay muted so the price is the only emphasis.
- **Cart** (alibaba.com look, owner's decision of 7 December 2026): the header panel of the cart lists the lines by supplier and product in a list that scrolls (SALE tag, picture with the options, price, struck original price and quantity on `bg-surface-muted`), above a footer with `shadow-panel-footer`: subtotal of the ticked lines, savings in `text-sale` and *Go to cart* (`deep`). The red count on the cart icon is a pill. `/cart` has its own chrome (`(cart)` route group): one header bar with the plain search (`SearchBar plain`) and no cart icon, and the gray footer bar. The page: 28px title; black 24px tick boxes for all, each supplier, product and variation (half ticked when only some are; only ticked lines count and go to checkout); a product row with the SALE tag, title, wishlist and bin icons with tooltips, certificate tags, the dispatch estimate and the minimum order; each variation in a gray `rounded-xl` box with a 120px picture, the options that open a picker of tags (the chosen one with an orange corner check), the unit price with an info popover of the prices by quantity, the struck price with the discount, a round quantity box and a bin that asks first in a dialog with two round buttons. On the right a sticky `shadow-cart-summary` card: pictures, item subtotal, discount in `text-saving`, shipping fee (not available yet), subtotal, savings, *Check out* (`deep`, 48px) and order protection with the payment logos.
- **Checkout**: Same solid `Button`, `Card`, `Input`, `Badge`, and `border-border` language; no discovery hero.

---

## 10. Pre-Commit Review Checklist

- [ ] Only `neutral`, `primary` (`#FA6400`), and `accent` (`#FF2D0D`) colors used; zero hardcoded hex/palette/white classes.
- [ ] `Button` uses solid variants (`default`/`secondary`/`outline`/`ghost`/`destructive`), zero gradient buttons.
- [ ] Page width `<= 1440px` (`max-w-page`); radii `<= 8px`; no `rounded-full` on badges/buttons/cards.
- [ ] Inline links use `text-primary-text` (`4.65:1` contrast); icons use `lucide-react`.
- [ ] Both light and `.dark` themes verified visually; focus rings and `prefers-reduced-motion` respected.
- [ ] `loading`, `empty`, `error`, `disabled`, and `success` states covered where applicable.
- [ ] Responsive at `320px` / `768px` / `1440px` with zero horizontal scroll.
- [ ] `npm run verify` (`lint` + `typecheck` + `build`) passes cleanly.
