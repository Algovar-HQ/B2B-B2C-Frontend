# Adding Features Guide

Follow this repeatable workflow whenever adding a new page, domain feature (e.g., `cart`, `catalog`, `rfq`, `checkout`, `auth`), or UI component.

---

## 1. Before You Write Code

1. Read [design-rules.md](design-rules.md) and [tokens-reference.md](tokens-reference.md).
2. Check if an existing UI primitive in `src/components/ui/` already covers your need (`Button`, `Card`, `Badge`, `Alert`, `Dialog`, `Tabs`, `Input`, `Select`, `Textarea`, `Checkbox`, `Radio`, `Label`).
3. If you need an additional interactive Radix primitive (`Sheet`, `DropdownMenu`, `Tooltip` and `Popover` are in `src/components/common/`), install it with:
   ```bash
   npx shadcn@latest add <component>
   ```
   Verify afterwards that `src/app/globals.css` was not overwritten with raw `:root` / `.dark` hex blocks (see [design-rules.md](design-rules.md)).

---

## 2. Where Every File Goes (Example: `rfq` / Request for Quote)

Create only the files the feature needs. `rfq` has no type, service or store of its own.

| Layer | File Path | Responsibility |
| --- | --- | --- |
| **Types** | `src/types/rfq.ts` | Request/response types |
| **Schema** | `src/schemas/rfq.schema.ts` | `zod` schema + inferred form type |
| **Service** | `src/services/rfq.ts` | Server-only reads |
| **Endpoints** | `src/lib/api/rfq.ts` | `rfqApi`: one function per backend endpoint, snake_case body |
| **Mutation / query hook** | `src/hooks/queries/use-rfq.ts` | `useMutation` / `useQuery` that calls `rfqApi`, answers a `FormResult` |
| **Server Action** *(only while the backend lacks the endpoint)* | `src/lib/actions/rfq.ts` | Checks the input, returns a `FormResult`; its hook in `src/hooks/use-rfq.ts` uses `callAction` |
| **Store** *(if client state needed)* | `src/stores/rfq.store.ts` | `zustand` client state |
| **Feature UI** | `src/features/rfq/RfqForm.tsx` | Feature-specific components (`"use client"` only if interactive) |
| **Route Page** | `src/app/(storefront)/rfq/page.tsx` | Thin route that renders `<RfqView />` |

---

## 3. Component Coding Standards

- **Props & exports**: Export the component. Export its props type only when another file uses it.
- **Responsive & mobile-first (priority)**: Build mobile-first (`320px` -> `sm` -> `md` -> `lg`). Stack side-by-side actions on mobile (`grid-cols-1 sm:grid-cols-2`), use `min-w-0` on flex/grid containers holding scroll areas/tables, wrap wide tables in `overflow-x-auto`, keep `44px` minimum touch targets on primary buttons/inputs, and verify zero horizontal overflow at `320px`.
- **Styling**: Use token utilities (`bg-surface`, `text-foreground`, `text-muted-foreground`, `text-primary-text`, `border-border`, `rounded-control`, `rounded-surface`, `shadow-surface`). Use `cn()` from `@/lib/utils` for conditional or merged `className` props.
- **Icons**: Import from `lucide-react`. Pair icons with text or provide `aria-label` for icon-only buttons.
- **Forms**: Use the shared `Form` from `@/components/common` with a Zod schema, a list of fields and a mutation hook. Read the skill `form` first.
- **Data**: API and `src/data/` values go through `sanitize` at the top level (`sanitize(value, "array")` before `.map`) and `?.` on every nested hop, in the service and again in the component that reads them; their props are optional. See `AGENTS.md`, "API and placeholder data".
- **States**: Every feature section must handle `loading`, `empty` (with call-to-action), `error` (clear recovery message), and `success`.

---

## 4. Verification Before Finishing

Run the full check suite:
```bash
npm run verify
```
And visually check light mode, `.dark` mode (via the header theme toggle), and `320px` / `768px` / `1440px` viewports.
