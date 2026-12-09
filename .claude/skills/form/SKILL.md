---
name: form
description: How to build forms in this project with the schema-driven Form component (React Hook Form + Zod + a mutation hook that calls the backend, or a Server Action). Use whenever creating or editing a form, a form field or form validation. Prefer it over hand-written form, label and error markup.
---

# Form (schema-driven)

`import { Form } from "@/components/common"`. Source and types: `src/components/common/form/`.
Live example of the field types: `/components#schema-form`.

**Rule:** do not hand-write `<form>` + `Label` + `Input` + error markup. Write a Zod schema and a list
of fields. `Form` renders, validates and submits. The result is a notification.

**Use it for every form.** The only exceptions are the search box and filters, which write to the URL
(`next/form`, see `src/features/search/FilterForm.tsx`), and a single control in a row, such as the cart quantity
(`<form action>`). Ask before adding another exception. If `Form` lacks something, extend it.

## Steps for a new form

**1. Schema** in `src/schemas/<domain>.schema.ts`. Reuse `requiredText`, `optionalText`, `emailText`,
`destinationCountry` and `wholeNumberText` from `src/schemas/fields.schema.ts`.

```ts
export const contactSchema = z.object({
  email: emailText,
  topic: z.enum(["order", "other"], "Choose a topic."),
  orderNumber: optionalText,
});
export type ContactDetails = z.infer<typeof contactSchema>;
```

**2. Endpoint** in `src/lib/api/<domain>.ts`, with the body and answer as the backend names them.

```ts
export const contactApi = {
  send: (data: { email: string; topic: string; order_number?: string }) =>
    api.post<{ message?: string }>("/contact", data),
};
```

**3. Mutation hook** in `src/hooks/queries/use-<domain>.ts`. It turns the form values into the body.

```ts
export const useSendContact = () =>
  useMutation<FormResult, Error, ContactDetails>({
    mutationFn: ({ email, topic, orderNumber }) =>
      contactApi.send({ email, topic, order_number: orderNumber || undefined }),
  });
```

The backend's `message` becomes the success notification and its field errors appear below the fields,
see "Writes and notifications" in `AGENTS.md`. Return `{}` when the page shows the result itself.

**While the backend lacks the endpoint**, use a Server Action in `src/lib/actions/<domain>.ts` instead of steps
2 and 3. It validates again with the same schema, because an action is a public endpoint. Its hook is in
`src/hooks/use-<domain>.ts`: `useMutation({ mutationFn: callAction(sendContact) })`.

```ts
"use server";

export async function sendContact(input: ContactDetails): Promise<FormResult<ContactDetails>> {
  const { fieldErrors } = validateForm(contactSchema, input);
  return fieldErrors ? { fieldErrors } : { error: "Messages are not available yet." };
}
```

**4. Form** in `src/features/<feature>/`, as a Client Component: the fields can hold functions.

```tsx
"use client";

<Form
  schema={contactSchema}
  defaultValues={{ email: "", topic: "order", orderNumber: "" }}
  mutation={useSendContact()}
  submitLabel="Send message"
  sections={[
    {
      title: "Your message",
      columns: 2,
      fields: [
        { name: "email", type: "email", label: "Email", inputProps: { autoComplete: "email" } },
        {
          name: "topic",
          type: "select",
          label: "Topic",
          options: [
            { value: "order", label: "Order" },
            { value: "other", label: "Other" },
          ],
        },
        {
          name: "orderNumber",
          type: "text",
          label: "Order number",
          showWhen: (values) => values.topic === "order",
        },
      ],
    },
  ]}
/>
```

Existing forms to copy from: `src/features/auth/RegisterForm.tsx` (one column),
`src/features/rfq/RfqForm.tsx` (sections), `src/features/checkout/CheckoutForm.tsx` (fields from server data, address),
`src/features/product-detail/PurchaseForm.tsx` and `OptionFields.tsx` (array values, own layout),
`src/features/business-account/` (two steps, files, labels per country).

## `Form` props

| Prop | Meaning |
|---|---|
| `schema` | Zod object. Its input and output types must match: no `z.coerce`, no type-changing `transform` |
| `defaultValues` | A value for **every** field: `""` for text, `false` for a checkbox. When they change, fields the user has not touched follow |
| `mutation` | The hook of step 3 |
| `onSuccess?` | `(answer, values)`. What else happens after success: close a panel, next step, `router.push`. The action must not call `redirect()`. `answer` has the type the hook answers with, such as `SignInResult` with its `mfaToken` |
| `sections` | `{ title?, columns?: 1 \| 2, fields }[]`. Two columns start at the `sm` breakpoint |
| `submitLabel` | Says what happens: "Create account", not "Submit" |
| `wideSubmit?` | Submit button as wide as the form, for a narrow column |
| `submitVariant?` | `"cta"`: the rounded 36px button and the tight spacing (fields 10px apart) of the header panels |
| `children` | Own layout instead of `sections` and `submitLabel`, see below |

## Own layout

Only when fields and the submit button belong in different places, as on the product page. Pass `children`
instead of `sections` and `submitLabel`, and render these inside:

- `<FormFields schema sections>` from `@/components/common` for the fields.
- One `<Button type="submit">`, disabled while `useFormContext().formState.isSubmitting`.
- `useWatch({ name })` where another part of the page shows a value.

## Field config

Every field has `name`, `type`, `label`, and can have `hideLabel`, `description`, `required`, `fullWidth`, `showWhen`
and `onChange`.

| `type` | Extra |
|---|---|
| `text`, `email`, `tel`, `password`, `date` | `inputProps?` |
| `textarea` | `inputProps?` |
| `select` | `options`, `placeholder?` (an empty first option, also shown while nothing is chosen). Renders the shared `Select`, not a native one |
| `radio` | `options`, shown side by side as boxes; `image` in an option replaces its text |
| `checkbox` | none, the value is a boolean |
| `code` | `send(values)` (the `mutateAsync` of the hook that sends the code), `sendTo?` (fields checked before sending), `sent?` (the code went out before the form opened). A 6-digit code beside Send code, which waits 60 seconds before it sends again. Schema: `verificationCode` from `src/schemas/fields.schema.ts` |
| `file` | `accept`. Schema: `uploadedFile(mimeTypes, message)` from `src/schemas/fields.schema.ts`. Leave the field out of `defaultValues`. A Server Action takes 1 MB in total: do not send files through it |
| `custom` | `render(props)`, see below |

- **Required mark:** the `*` is automatic. A field is required when its schema rejects the empty value. Set
  `required` only when the rule is in `superRefine`. Do not write "(optional)" in labels.
- **Numbers and money:** `type: "text"` with `inputProps: { inputMode: "numeric" }` (or `"decimal"`) and a
  string schema: `wholeNumberText` from `src/schemas/fields.schema.ts`, or a regex as in `src/schemas/rfq.schema.ts`. Strings stay exact, floats do not.
- **`inputProps`:** always set `autoComplete` for personal details and passwords.
- **`description`** is the hint below the control. The error replaces it.
- **`fullWidth`** takes the whole row in a two-column section.
- **`hideLabel`** keeps the label for screen readers only, where a placeholder or the panel title says what to enter
  (the delivery panel of the header).

## Dependent fields

- `showWhen(values)` shows a field only while it returns true.
- `onChange(form)` runs after a change, for example `form.resetField("region")`.
- A hidden field **keeps its value and is still validated**. Allow `""` in its schema, require it in
  `superRefine` only when it is visible, and reset it when it must not be sent.
- One name may appear several times with exclusive `showWhen` rules, for example one region field per
  country with its own label. See `src/components/common/addressFields.ts`.
- When options or rules come from the server, build the schema with a function that takes them
  (`createCheckoutSchema(markets)`) and use it in both the form and the action.

## Custom controls

`render` gets `ref` (the focus when the field is invalid), `id`, `value`, `onChange`, `onBlur`, `aria-invalid`, `aria-describedby` and `aria-required`. Pass them all on.

```tsx
{
  name: "amount",
  type: "custom",
  label: "Amount",
  render: ({ value, onChange, ...control }) => (
    <Input
      type="range"
      className="accent-primary"
      value={String(value)}
      onChange={(event) => onChange(event.target.value)}
      {...control}
    />
  ),
}
```

Do not call hooks inside `render`. Return a component and call them there; it can read sibling fields with
`useFormContext()`. When a second form needs the same control, add a field type to
`src/components/common/form/` instead.

## What `Form` does for you

- Validates on submit, then again while the user corrects a field. Focuses the first invalid field.
- Puts `fieldErrors` from the action on their fields. `QueryProvider` shows `message`, `error` and a failed
  request as a notification.
- Disables the button while submitting. Do not add your own `loading` or `error` state.
- Clears `password` fields when the page is left, because Next.js keeps that page hidden in the DOM.
- Uses unique ids. Never find a field by `id`.

## Rules

- One submit button, the shared `Button`. `Form` renders it, except with an own layout.
- Never log form values. Keep `logging.serverFunctions: false` in `next.config.ts`.
- Never claim success for something that did not happen. Return `error` while the API is missing.
- Add a field type or prop only when a real form needs it, then update this file and
  `src/components/showcase/SchemaFormShowcase.tsx`.
