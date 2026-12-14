# Design Tokens Reference

Complete mapping from [src/styles/tokens.css](../src/styles/tokens.css) → [src/app/globals.css](../src/app/globals.css) → Tailwind CSS v4 utility classes.  
**Rule:** Never hardcode values in JSX. Use the utility class column below.

---

## 1. Colors (3 Families Only)

### Surfaces & Structure
| Semantic Token | Light Value | Dark Value (`.dark`) | Tailwind Utilities | Usage |
| --- | --- | --- | --- | --- |
| `--background` | `#ffffff` | `#111111` | `bg-background` | Page canvas |
| `--foreground` | `#222222` | `#f7f7f7` | `text-foreground` | Primary body & heading ink |
| `--surface` | `#ffffff` | `#1a1a1a` | `bg-surface` | Cards, inputs, header, dialogs |
| `--surface-muted` | `#f7f7f7` | `#222222` | `bg-surface-muted` | Subtle section backgrounds, image wells |
| `--surface-inverse` | `#1a1a1a` | `#f7f7f7` | `bg-surface-inverse` | High-contrast chips / tooltips |
| `--media` | `#f7f7f7` | `#f5f5f5` | `bg-media` | Behind product images, light in both themes |
| `--media-foreground` | `#222222` | `#222222` | `text-media-foreground` | Text on `bg-media`, such as a payment method without a logo |
| `--card` / `--card-foreground` | `--surface` / `--foreground` | `--surface` / `--foreground` | `bg-card text-card-foreground` | Card containers (shadcn compat) |
| `--popover` / `--popover-foreground` | `--surface` / `--foreground` | `--surface` / `--foreground` | `bg-popover text-popover-foreground` | Dropdowns, popovers, dialogs |
| `--muted` / `--muted-foreground` | `#f5f5f5` / `#666666` | `#222222` / `#a3a3a3` | `bg-muted text-muted-foreground` | Secondary text, subtle badges, hover fills |
| `--subtle` | `#757575` | `#8f8f8f` | `text-subtle` | Placeholders, struck-through prices, metadata |
| `--border` | `#e5e7eb` | `#2e2e2e` | `border-border` | Structural hairlines & card borders |
| `--border-strong` | `#d1d5db` | `#444444` | `border-border-strong` | Inputs, outline buttons, hover emphasis |
| `--input` | `#d1d5db` | `#3a3a3a` | `border-input` | Form control borders |
| `--ring` | `#ff7a1a` | `#ff8a3d` | `outline-ring ring-ring` | Keyboard focus ring |
| `--backdrop` | `rgb(17 17 17 / 0.5)` | `rgb(0 0 0 / 0.72)` | `bg-backdrop` | Modal/drawer overlay scrim |
| `--backdrop-menu` | `rgb(0 0 0 / 0.6)` | `rgb(0 0 0 / 0.6)` | `bg-backdrop-menu` | Below the open category panel of the header |

### Brand (`primary` — Orange `#FA6400`)
| Semantic Token | Light Value | Dark Value (`.dark`) | Tailwind Utilities | Usage |
| --- | --- | --- | --- | --- |
| `--primary` | `#fa6400` | `#fa6400` | `bg-primary text-primary border-primary` | Solid primary buttons, borders, large icons |
| `--primary-hover` | `#cc4900` | `#e05500` | `hover:bg-primary-hover` | Primary button hover (`4.65:1` with white) |
| `--primary-foreground` | `#ffffff` | `#ffffff` | `text-primary-foreground` | Text inside solid primary buttons |
| `--primary-subtle` | `#fff5ed` | `20% primary-500` | `bg-primary-subtle` | Soft orange highlights / active backgrounds |
| `--primary-text` | `#cc4900` | `#ffa76b` | `text-primary-text` | Small inline links & labels (`>= 4.5:1` contrast) |
| `--cta` | `#ff6600` | `#ff6600` | `bg-cta` | *Create account* button in the header (`Button variant="cta"`) |
| `--menu-info` / `--menu-info-foreground` | `#cbeaff` / `#00346d` | same | `bg-menu-info`, `text-menu-info-foreground` | Manufacturers panel of the header only |
| `--menu-deal` / `--menu-deal-border` / `--menu-deal-accent` / `--menu-deal-highlight` | `#fff8f6` / `#ffe2da` / `#d64000` / `#cc3d00` | the first two: 10% / 28% `primary-500` over `neutral-900`; the others the same | `bg-menu-deal` and so on | Tinted cards: dropshipping panel, search suggestions, recommended suppliers; orange buttons of the compare bar |
| `--home-promo-foreground` | `#4b1d1f` | same | `text-home-promo-foreground`; background `bg-(image:--surface-home-promo)` (`#ffe4ca` to `#ffd3d4`) | Offer strip of the home page only |
| `--home-banner-deal` | `#fff8f6` | same | `bg-home-banner-deal` | Orange slides of the home banner, which stay light in the dark theme |
| `--sidebar` / `--ai-prompt-border` | `#f2f4f6` / `#ff9359` | `#1a1a1a` / same | `bg-sidebar`, `border-ai-prompt-border` | Column and ask of the AI Mode workspace only |
| `--ai-intro` / `--ai-intro-accent` | `#fffdf0` / `#ff4d00` | `#111111` / same | `bg-ai-intro`, `text-ai-intro-accent` | Page about AI Mode only |
| `--surface-result-card` | White, fading at the bottom to `#ffd8d8`, `#fff2eb`, `#fffce5` | `neutral-900` | `bg-(image:--surface-result-card)` | Product cards of the search results only |
| `--menu-sell-accent` / `--menu-sell-action` / `--menu-sell-foreground` | `#2b73ff` / `#0047d1` / `#082258` | same | `text-menu-sell-accent` and so on; background `--surface-menu-sell` | Sell panel of the header only |
| `--hub-1` … `--hub-5` / `--pick-info` | `#568061`, `#967000`, `#268475`, `#c45516`, `#378276` / `#0066cc` | same | `--color-hub-*` as the card color `--hub`, `text-pick-info` | Industry hub cards and the blue notes of the picks, worldwide page only |
| `--delivery-select` | `#2684ff` | same | `border-delivery-select`, `ring-delivery-select` | Border of the country box in the delivery panel of the header only |
| `--surface-sale-tag` | `#ff1a4b` to `#ff4d6d` | same | `bg-(image:--surface-sale-tag)` | SALE tag of the cart panel and the cart page only (`SaleTag`) |
| `--saving` | `#f7421e` | same | `text-saving` | Discount and savings in the order summary of the cart page only |
| `--certificate-tag` / `--certificate-tag-foreground` | `#e7f4ff` / `#0a3d8f` | same | `bg-certificate-tag`, `text-certificate-tag-foreground` | Certificate tags of a product in the cart page only |
| `--sale` | `#de0505` | same | `bg-sale`, `text-sale` | Discount badges and amounts: worldwide picks and the product page |
| `--offer` / `--offer-foreground` | `#ffedea` / `#b83b00` | `accent-900` / `primary-300` | `bg-offer`, `text-offer-foreground` | Coupon line, customization and AI links of the product page only |
| `--good` / `--action-deep` | `#0d8046` / `#d64000` | same | `text-good`, `bg-action-deep` | Product page only: order protection and certificate icons, the Company profile button and review avatars |
| `--surface-sale-banner` | `#ffd6dd` to `#fff4f5` | `accent-900` to `neutral-900` | `bg-(image:--surface-sale-banner)` | Sale strip of the product page only |

### Neutral Action (`secondary`)
| Semantic Token | Light Value | Dark Value (`.dark`) | Tailwind Utilities | Usage |
| --- | --- | --- | --- | --- |
| `--secondary` | `#f5f5f5` | `#222222` | `bg-secondary` | Secondary button surface |
| `--secondary-hover` | `#e5e7eb` | `#333333` | `hover:bg-secondary-hover` | Secondary button hover |
| `--secondary-foreground` | `#1a1a1a` | `#f7f7f7` | `text-secondary-foreground` | Secondary button ink |

### Signal & Sale (`accent` — Red `#FF2D0D`)
| Semantic Token | Light Value | Dark Value (`.dark`) | Tailwind Utilities | Usage |
| --- | --- | --- | --- | --- |
| `--accent` | `#fff1ef` | `#6b1100` | `bg-accent` | Sale / discount badge background |
| `--accent-solid` | `#e62500` | `#ff6045` | `bg-accent-solid border-accent-solid` | Strong error / promo borders & solids |
| `--accent-hover` | `#b91e00` | `#ff2d0d` | `hover:bg-accent-hover` | Destructive / solid accent hover |
| `--accent-foreground` | `#b91e00` | `#ffbcb0` | `text-accent-foreground` | Sale price, discount text, error mark |

### Semantic Status (Built from the 3 Families)
| State | Surface | Border / Accent | Text / Foreground | Visual Rule |
| --- | --- | --- | --- | --- |
| **Info** | `bg-info-subtle` (`neutral-100`) | `border-border-strong` | `text-info` (`neutral-800`) | Neutral + `Info` icon |
| **Success** | `bg-success-subtle` (`neutral-100`) | `border-success` (`neutral-800`) | `text-success` (`neutral-900`) | Neutral dark + `CheckCircle2` icon (never orange!) |
| **Warning** | `bg-warning-subtle` (`primary-50`) | `border-warning` (`primary-700`) | `text-warning` (`primary-700`) | Primary orange + `AlertTriangle` icon |
| **Destructive / Error** | `bg-destructive-subtle` (`accent-50`) | `border-destructive` (`accent-600`) | `text-destructive` (`accent-700`) / `text-destructive-foreground` | Accent red + `AlertCircle` icon |

### Signature Section Surfaces
| Utility Class | Token | Purpose |
| --- | --- | --- |
| `.promo-gradient` + `text-promo-foreground` | `--surface-promo`, `--promo-foreground` | Top announcement strip |
| `.hero-gradient` | `--surface-hero` | Home storefront search hero section |
| `bg-(image:--surface-landing)` | `--surface-landing` | Header and large search of landing pages; dark theme uses `--surface-hero` |
| `bg-(image:--surface-search)` | `--surface-search` | Gradient border of the header search boxes |
| `Button variant="search"` | `--surface-search-button` | Submit of the header search |

---

## 2. Radius Scale (`8px` Maximum)

| Token | Value | Utility | Intended Use |
| --- | --- | --- | --- |
| `--palette-radius-none` | `0px` | `rounded-none` | Flush edges |
| `--palette-radius-xs` | `2px` (`0.125rem`) | `rounded-xs` | Product image thumbs, inline code, `kbd`, `Badge` |
| `--palette-radius-sm` | `3px` (`0.1875rem`) | `rounded-sm` | Tight tags |
| `--palette-radius-md` / `--radius-control` | `4px` (`0.25rem`) | `rounded-md` / `rounded-control` | `Button`, `Input`, `Select`, `Textarea`, `Alert` |
| `--palette-radius-lg` / `--radius-surface` | `6px` (`0.375rem`) | `rounded-lg` / `rounded-surface` | `Card`, `Dialog`, `Sheet`, product cards |
| `--palette-radius-search` / `--radius-search` | `20px` (`1.25rem`) | `rounded-search` | The header search boxes only (owner exception) |
| `--palette-radius-popup` / `--radius-popup` | `12px` (`0.75rem`) | `rounded-popup` | Header popups, menu panel cards, the cards of the search results and the worldwide guide only; the popups take `shadow-popup` |
| `--palette-radius-menu-media` / `--radius-menu-media` | `16px` (`1rem`) | `rounded-menu-media` | Large picture of a header menu panel; verified supplier cards of the worldwide page |
| `--palette-radius-xl` | `8px` (`0.5rem`) | `rounded-xl` (and `rounded-2xl` cap) | Search bar frame, major containers (**max allowed**) |
| `--palette-radius-full` | `9999px` | `rounded-full` | **Avatars and tiny status dots only** |

---

## 3. Shadows & Stacking (Z-Index)

| Utility | Token | Use Case |
| --- | --- | --- |
| `shadow-none` | `--palette-shadow-none` | Flat surfaces |
| `shadow-surface` | `--shadow-surface` | Cards & panels (`0 1px 2px rgb(17 17 17 / 0.05)`) |
| `shadow-overlay` | `--shadow-overlay` | Dialogs, drawers, popovers, dropdowns |
| `z-base` (`0`), `z-dropdown` (`20`), `z-sticky` (`30`), `z-overlay` (`40`), `z-modal` (`50`), `z-toast` (`60`), `z-tooltip` (`70`) | `--z-*` | Semantic stacking layers |

---

## 4. Layout, Typography & Motion

| Category | Utility | Token | Value |
| --- | --- | --- | --- |
| Page width | `max-w-page` | `--layout-page-max` | `90rem` (`1440px`) |
| Prose width | `max-w-prose` | `--layout-prose-max` | `65ch` |
| Below the sticky header, flush | `lg:top-(--layout-header-bar)` | `--layout-header-bar` | `6.8125rem` (`109px`), the header from `lg`; the section tabs of the product page |
| Product card min | CSS grid `minmax(min(var(--layout-product-min),100%),1fr)` | `--layout-product-min` | `14rem` (`224px`) |
| Large title type | `text-tab` | `--text-tab`, `--text-tab-leading` | `1.75rem` (`28px`), line height `2.125rem` (`34px`) |
| Product page price | `text-price` | `--text-price`, `--text-price-leading` | `1.625rem` (`26px`), line height `2.4375rem` (`39px`); prices of the product page only |
| Search suggestion type | `text-suggest` | `--text-suggest`, `--text-suggest-leading` | `0.9375rem` (`15px`), line height `1.3125rem` (`21px`); header search panels only |
| App badge type | `text-badge` | `--text-badge` | `0.5rem` (`8px`); small print of the app store badges only |
| Fine print | `text-fine` | `--text-fine` | `0.6875rem` (`11px`), line height `1rem`; note below the AI Mode workspace |
| Titles of the page about AI Mode | `text-intro-lead`, `text-intro-strong`, `text-intro-section` | `--text-intro-*` | Up to `60px`, `88px` and `64px`, smaller on narrow screens |
| AI Mode ask | `rounded-prompt`, `shadow-prompt` | `--radius-prompt`, `--shadow-prompt` | `24px`; `0 0 8px rgb(250 100 0 / 0.12)` |
| Slide in from the right edge | `enter-from-right` | `--motion-slow`, `--ease-out` | Fades in from its own width to the right (`320ms`); the side toolbar. Not `animate-*`: Tailwind takes that prefix for its own animations and drops the utility |
| Hidden scroll bar | `scrollbar-none` | — | Rows of chips with their own arrow, the AI Mode start screen |
| Thin scroll bar: 6px, rounded `--border-strong` thumb, no track | `scrollbar-slim` | `--border-strong`, `--radius-control` | The text of the search box. Other scroll bars are the browser's own, as on the reference site; they follow the theme (`color-scheme`) |
| Header search shadows | `shadow-search`, `shadow-search-panel`, `shadow-search-button` | `--shadow-search`, `--shadow-search-panel`, `--shadow-search-button` | Box with the focus; panel below it; soft light inside the `search` button |
| AI Mode tab of the large search | `bg-glass`, `line-flow` | `--surface-search`, `--surface-glass-highlight`, `--surface-glass-shine`, `--shadow-search-button`, `--motion-shine`, `--palette-search-stops`, `--motion-flow` | Glossy glass: the search gradient under a highlight on the top half (white 35% fading out by 55%) and a soft light inside, with a white 55% sheen sweeping across in the first 40% of `3.5s`, then resting; the search gradient running along its divider (`8s`) |
| Floating pill shadow | `shadow-float` | `--shadow-float` | `0 2px 6px 2px rgb(0 0 0 / 0.12)` (dark `0.5`); home page pills, carousel arrows, the side toolbar and the round buttons of the product page |
| Product page card | `shadow-card` | `--shadow-card` | `0 0 8px rgb(0 0 0 / 0.06)` (dark `0.5`); cards and panels of the product page only |
| Cart panel footer | `shadow-panel-footer` | `--shadow-panel-footer` | `0 -2px 6px 2px rgb(0 0 0 / 0.12)`; fixed footer of the cart panel of the header only |
| Cart order summary | `shadow-cart-summary` | `--shadow-cart-summary` | `0 -4px 20px rgb(0 0 0 / 0.06)`; order summary of the cart page only |
| Chat window shadow | `shadow-chat-window` | `--shadow-chat-window` | `-4px -4px 14px rgb(0 0 0 / 0.1)`; the chat window at the bottom right |
| Country list shadow | `shadow-select-menu` | `--shadow-select-menu` | `0 0 0 1px rgb(0 0 0 / 0.1), 0 4px 11px rgb(0 0 0 / 0.1)`; country list of the delivery panel only |
| Full-width muted band | `bleed-muted` | `--surface-muted` | Background out to the window edges while the content keeps the page width (home welcome strip) |
| Headings and text | `Title`, `Paragraph`, `Text`, `TextLink` | `src/components/ui/typography.tsx` | Levels in `design-rules.md` §6 |
| Fonts | `font-sans`, `font-mono`, `font-heading` | `--font-sans`, `--font-mono` | `Inter`, `Geist_Mono` |
| Motion speed | `duration-fast` (`120ms`), `duration-base` (`200ms`), `duration-slow` (`320ms`), `duration-slide` (`500ms`, carousel slides only) | `--motion-*` | Collapses to `0ms` under `prefers-reduced-motion` |
| Easing | `ease-standard`, `ease-out`, `ease-in-out` | `--ease-*` | Controlled cubic-bezier curves |
