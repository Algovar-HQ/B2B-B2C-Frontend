---
name: Project Design System
description: Use for any UI, styling, layout, theme, color, typography, shadow, radius, font, container, or frontend design work in this project. Enforces token-only styling by loading docs/design-rules.md and styles/tokens.css before making design decisions.
---

# Project Design System

This project is token-driven. Never make an ad-hoc visual decision: every color,
radius, shadow, background, font, container width, spacing, motion and z-index value
must come from `styles/tokens.css`.

## Required workflow

1. **Read `docs/design-rules.md` first.** It is the contract: naming convention,
   usage rules, accessibility, states, responsive, motion, content and shadcn rules.
2. **Read `styles/tokens.css` second.** Identify the existing primitive, semantic and
   compatibility tokens that cover the task. Never guess a token name.
3. **Inspect the nearest existing component** for the established utility pattern.
4. **Design before coding.** Name the semantic intent (e.g. muted foreground) before
   choosing a utility. If no semantic token exists, add one in both light and `.dark`.
5. **Implement with token-backed utilities only.** Examples:
   `bg-surface`, `text-muted-foreground`, `border-border`, `rounded-surface`,
   `shadow-surface`, `max-w-page`, `text-sm`. Use `cn()` for conditional classes.
6. **Audit with the checklist** in `docs/design-rules.md` §7, including the easy-to-miss
   items below.
7. **Verify** with `npm run build` and `npm run lint`, and review light and dark themes.

## Hard rules

- Do not hardcode colors, hex values, palette names (`zinc-*`, `gray-*`), pixel radii,
  raw shadows, font sizes, or container widths in components or pages.
- Do not use arbitrary values (`bg-[#...]`, `rounded-[7px]`) for system decisions.
- Do not edit generated `components/ui/*` shadcn files to restyle them; change tokens.
- Do not reintroduce `:root` / `.dark` value blocks in `app/globals.css`.
- Do not add a primitive when an existing one expresses the same value.

## Things commonly missed — always check

- States: default, hover, focus-visible, active, disabled, loading, empty, error, success.
- Contrast: 4.5:1 body, 3:1 large text; never color-only meaning.
- Keyboard access, visible focus ring, accessible names for icon-only controls, labels for fields.
- Reduced motion; touch targets of at least 44px; no hover-only information.
- Responsive at 320 / 768 / 1280; no horizontal overflow; line length under ~80ch.
- Dark mode semantic overrides; status colors keep their meaning in both themes.
- Copy: plain, sentence case, active voice, buttons that say what happens.
- Consistent radius per hierarchy, one shadow per elevation level, `z-*` from tokens.

## Adding a token

Primitive → semantic (light + `.dark`) → `@theme inline` alias in `app/globals.css`
(only if a utility is needed) → update `docs/design-rules.md` → replace hardcoded usages.

If `shadcn init/apply` rewrites `app/globals.css`, restore the tokens import and theme
mapping described in `docs/design-rules.md` §6.
