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

## Project Engineering & Design System Rules (Project-Owned)

1. **Architecture & Next.js 16**:
   - Read `docs/architecture.md` and `docs/adding-features.md` before adding routes, features, stores, or providers.
   - All application source lives under `src/` (`@/*` resolves to `./src/*`). Keep `src/app/` thin and place domain UI under `src/features/<feature>/`.
   - Server Components are the default; isolate `"use client"` to interactive leaves. Because `cacheComponents: true` is enabled in `next.config.ts`, wrap dynamic request reads (`cookies`, `headers`, `searchParams`, uncached fetches) in `<Suspense>` or cache explicitly with `"use cache"`.

2. **Strict Design System (Zero Ad-Hoc Visual Values)**:
   - Load `.opencode/skills/design-system/SKILL.md` (`.agents/skills/design-system/SKILL.md`) and read `docs/design-rules.md`, `docs/tokens-reference.md`, and `src/styles/tokens.css` before making any UI or CSS changes.
   - **3 color families only**: `neutral`, `primary` (`#FA6400`), `accent` (`#FF2D0D`). Never hardcode hex values, palette classes (`slate-*`, `gray-*`, `orange-*`, `red-*`), `text-white`, raw shadows, or pixel radii in components.
   - **Solid Button system**: Use `Button` from `@/components/ui/button` (`default`, `secondary`, `outline`, `ghost`, `destructive`, `link`; `asChild` supported). **Do not use gradient buttons.**
   - **Tight radii (`8px` max)**: `rounded-control` (`4px`), `rounded-surface` (`6px`), max `rounded-xl` (`8px`). Never use `rounded-full` on buttons, badges, or cards.
   - **Mobile-first & responsive priority**: Design mobile-first (`320px` -> `sm` -> `md` -> `lg` -> `1440px`). Every new component, grid, modal, table, and navigation block must work smoothly on mobile with zero horizontal page overflow, comfortable `44px` touch targets, `min-w-0` on grid/flex children wrapping scroll areas, and stacked action pairs on narrow screens (`grid-cols-1 sm:grid-cols-2`).
   - **Icons & Primitives**: Use `lucide-react` icons (no raw `"✓"`, `"!"`, `"i"`, `"→"` text glyphs). Use lowercase filenames under `src/components/ui/` (`shadcn` convention).

3. **Token Workflow & Verification**:
   - Edit visual values only in `src/styles/tokens.css` (both `:root` light and `.dark`). Map new utilities in `src/app/globals.css` only when needed, and update `docs/tokens-reference.md`.
   - Always verify changes in light and `.dark` themes, across `320px` / `768px` / `1440px` viewports, and run `npm run verify` (`npm run lint && npm run typecheck && npm run build`).

Do not edit the managed Next.js blocks above; this section is project-owned.
