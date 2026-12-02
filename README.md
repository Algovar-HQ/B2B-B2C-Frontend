This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Project structure

UI is component based: pages are thin and only compose components.

```
app/
  layout.tsx                     shared header/footer + html/body
  page.tsx                       /  (marketplace homepage)
  components/page.tsx            /components (visual style guide for every element)
  structure/page.tsx             /structure (reuses the same components)
components/
  ui/                            primitives: Button, Card, Badge, Alert, form controls
  layout/                        SiteHeader, SiteFooter
  showcase/                      /components style-guide sections
  home/                          marketplace sections: search, benefits, categories, promo, product grid
  examples/                      PlaceholderCard (reference to copy), ClickCounter
  */index.ts                     barrel exports for "@/" imports
data/homepage.json               static homepage content
lib/                             shared data and helpers (no JSX)
styles/tokens.css                single source of truth for all visual values
docs/design-rules.md             design contract and review checklist
.opencode/skills/design-system/   skill that enforces the rules on AI agents
```

Rules of thumb:

- One component per file, default export plus an exported props type.
- Import with the `@/` alias, e.g. `import { Card } from "@/components/ui"`.
- Components are Server Components by default; add `"use client"` only when you need state, event handlers or browser APIs.
- `app/` is for routing only. When adding a feature: put the markup in `components/` and have the page pass data as props.
- Copy `components/examples/PlaceholderCard.tsx` as a starting point for new feature components; delete the `examples` folder once real features exist.

## Design system

All visual values (colors, radii, shadows, backgrounds, fonts, containers, spacing,
motion, z-index) live in `styles/tokens.css`. `app/globals.css` maps them to Tailwind
utilities; components use those utilities and never hardcode values.

Optimized for a wholesale ecommerce UI: 3 color families (neutral, primary
orange `#FA6400`, accent red `#FF2D0D`), Inter typography, one gradient button style,
1440px max page width, tight radii (8px max), four-tab header and wide bordered search.
Read
[`docs/design-rules.md`](docs/design-rules.md) before UI work — AI agents are required
to load the `design-system` skill via `AGENTS.md`.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
