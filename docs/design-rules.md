# Design rules

This document is the contract for all UI work in this project. The AI agent loads it
through the `design-system` skill before writing or changing any UI.

## 1. Single source of truth

Every visual value lives in [`styles/tokens.css`](../styles/tokens.css).
`app/globals.css` only maps those tokens into Tailwind utilities. Components consume
utilities; they never define visual values of their own.

```
primitive token  ->  semantic token  ->  shadcn/Tailwind alias  ->  utility class
--ds-color-brand-500  --ds-color-ring  --ring            ring / outline-ring/50
```

### Naming convention

`--ds-<category>-<item>-<variant>`

| Category | Example | Purpose |
| --- | --- | --- |
| `color` | `--ds-color-brand-500` | Raw palette, never applied directly in UI |
| `font` / `text` / `leading` / `tracking` | `--ds-font-sans`, `--ds-text-sm` | Type families, sizes, line heights, spacing |
| `radius` | `--ds-radius-md` | Corner radius scale |
| `shadow` | `--ds-shadow-lg` | Elevation scale |
| `space` / `container` / `layout` / `breakpoint` | `--ds-space-unit`, `--ds-layout-gutter` | Spacing, page width, chrome dimensions |
| `duration` / `ease` | `--ds-duration-base` | Motion timing |
| `z` | `--ds-z-modal` | Stacking layers |

### The three tiers

1. **Primitive** — raw values. Change a primitive to retheme the whole system.
2. **Semantic** — purpose (`--ds-color-muted-foreground`). Components use semantic
   tokens, never primitives. This is what makes dark mode work with one override block.
3. **Compatibility** — plain names (`--background`, `--radius`, `--primary`, …) kept so
   generated shadcn components keep working. They alias semantic tokens.

## 2. Usage rules

**Do**

- Use token-backed utilities: `bg-surface`, `text-muted-foreground`, `border-border`,
  `rounded-surface`, `shadow-surface`, `max-w-page`, `text-sm`.
- Use status tokens for meaning: `text-success`, `bg-warning-subtle`, `text-destructive`.
- Add a semantic token when the same visual decision appears twice.
- Use `cn()` from `@/lib/utils` to merge conditional classes.

**Do not**

- Hardcode colors, hex values, `zinc-*`/`gray-*` palettes, pixel radii, or shadow values
  in components or pages.
- Use arbitrary values (`bg-[#...]`, `rounded-[7px]`) for system decisions.
- Edit generated `components/ui/*` shadcn files to restyle them. Change tokens instead.
- Add a new raw palette value when an existing primitive can express the same intent.
- Reintroduce the old `:root` / `.dark` value blocks in `app/globals.css`; they are now in
  `styles/tokens.css`.

## 3. Design decisions and regulations

### Color and contrast

- Body text must reach at least 4.5:1 contrast; large text at least 3:1.
- Never communicate state with color alone — add text, icon, or shape.
- Focus indicators use `--ds-color-ring` via `outline-ring/50`; never remove focus styles.
- Status colors are fixed by meaning: success = green, warning = amber, danger = red,
  info = blue. Do not reuse them for decoration.

### Typography

- One family for UI (`--ds-font-sans`) and one for code/numbers (`--ds-font-mono`).
- Headings use `--ds-font-heading`; keep the type scale token-based.
- Keep body line lengths under ~80 characters (`max-w-prose`).
- Sentence case for labels and buttons. Avoid all-caps eyebrows, decorative em dashes,
  and accenting a single word in a heading unless the brief demands it.

### Spacing and layout

- All spacing is a multiple of `--ds-space-unit` (Tailwind spacing steps).
- Page width comes from `--ds-layout-container-page`; gutters from `--ds-layout-gutter`.
- Mobile first. Use the standard breakpoint utilities (`sm:`, `md:`, `lg:`).
  Breakpoints are the one value that cannot be a CSS variable: Tailwind emits them
  inside `@media`, so change the static values in `app/globals.css` and mirror them in
  `styles/tokens.css`.
- Test at 320px, 768px, and 1280px; no horizontal scrolling.

### Radius, border, elevation

- Radius: `rounded-xs/sm/md/lg/surface/full` only. One radius per hierarchy level.
- Borders: `border-border` for structure, `border-border-strong` for emphasis.
- Elevation: `shadow-surface` for cards, `shadow-overlay` for popovers/dialogs. Do not
  stack shadows or invent soft-grey defaults.
- Use `--ds-z-*` variables for stacking; never raw `z-50` guesses.

### States (frequently missed)

Every interactive element must define: default, hover, focus-visible, active/pressed,
disabled, and loading. Every data view must define: loading, empty, error, and success
states. Error messages say what happened and how to fix it; they never apologize.

### Motion

- Motion answers a user action (open, expand, confirm). Avoid non-triggered animation.
- Use one orchestrated moment per page, not per-card entrance effects.
- Respect `prefers-reduced-motion`; token durations collapse to zero automatically.

### Accessibility and semantics

- Use semantic HTML (`button`, `a`, `nav`, `main`, `label`) before ARIA.
- Keyboard reachable and operable; visible focus ring; no keyboard traps.
- Icon-only controls need accessible names. Form fields need associated labels.
- Minimum touch target 44px. Do not rely on hover alone for information.

### Content

- Write from the user's perspective, plain verbs, active voice, sentence case.
- Buttons say what happens ("Save changes", not "Submit").
- Placeholder copy should be realistic, not "Lorem ipsum".

## 4. Adding or changing a token

1. Add/change the **primitive** in `styles/tokens.css` under the correct category.
2. Add/change the **semantic** token that maps to it. Add both light and `.dark` values.
3. If a utility is needed, add the alias to `@theme inline` in `app/globals.css`.
4. Update this document if the convention or rule set changes.
5. Replace hardcoded usages in components with the new token-backed utility.
6. Run `npm run build` and `npm run lint`; check light and dark themes.

## 5. Dark mode

Dark mode is class-based: add `dark` to `<html>` (or a wrapper). Override semantic
tokens in the `.dark` block only — aliases, utilities, and components follow
automatically. Never write `dark:` overrides for a value that already has a semantic
token.

## 6. shadcn/ui

Generated components in `components/ui/` are library code. Theming happens through
tokens, not file edits. When you add a component with `npx shadcn@latest add ...`, it
picks up the same aliases. If `shadcn init/apply` rewrites `app/globals.css`, restore the
`@import "../styles/tokens.css"` line, the `@theme inline` mapping, and remove any
`:root`/`.dark` value blocks it reintroduces.

## 7. Review checklist

Before calling UI work done:

- [ ] No hardcoded colors, radii, shadows, fonts, or container widths.
- [ ] All token categories have semantic values for light and dark.
- [ ] Default/hover/focus/disabled/loading/error/empty states covered.
- [ ] Contrast, keyboard access, labels, and reduced motion verified.
- [ ] Responsive at 320 / 768 / 1280 with no overflow.
- [ ] Copy is plain, sentence case, and user-focused.
- [ ] `npm run build` and `npm run lint` pass.
