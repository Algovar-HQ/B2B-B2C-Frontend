// coding-standard: maintained
"use client";

import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { Form } from "@/components/common";
import { Input } from "@/components/ui";
import type { FormResult } from "@/types/form";
import ShowcaseSection from "./ShowcaseSection";

const schema = z.object({
  name: z.string().min(1, "Enter your name."),
  size: z.enum(["S", "M", "L"]),
  contact: z.enum(["email", "phone"]),
  phone: z.string(),
  code: z.string(),
  amount: z.string(),
  sample: z.boolean(),
  document: z.file().optional(),
  confirmed: z.boolean().refine((confirmed) => confirmed, "Confirm to continue."),
});

/** The field types of `Form` that the real forms do not all show. */
export default function SchemaFormShowcase() {
  return (
    <ShowcaseSection
      id="schema-form"
      title="Schema-driven form"
      description="Form renders and validates itself from a Zod schema and a list of fields."
    >
      <Form
        schema={schema}
        defaultValues={{
          name: "",
          size: "M",
          contact: "email",
          phone: "",
          code: "",
          amount: "50",
          sample: false,
          confirmed: false,
        }}
        mutation={useMutation<FormResult, Error, z.infer<typeof schema>>({
          mutationFn: async () => ({ message: "The form is valid" }),
        })}
        submitLabel="Check form"
        sections={[
          {
            columns: 2,
            fields: [
              { name: "name", type: "text", label: "Name", description: "Hint below the control" },
              {
                name: "amount",
                type: "custom",
                label: "Custom control",
                render: ({ value, onChange, ...control }) => (
                  <Input
                    type="range"
                    className="accent-primary"
                    value={String(value)}
                    onChange={(event) => onChange(event.target.value)}
                    {...control}
                  />
                ),
              },
              {
                name: "size",
                type: "radio",
                label: "Size",
                fullWidth: true,
                options: ["S", "M", "L"].map((size) => ({ value: size, label: size })),
              },
              {
                name: "contact",
                type: "radio",
                label: "Contact preference",
                options: [
                  { value: "email", label: "Email" },
                  { value: "phone", label: "Phone" },
                ],
              },
              {
                name: "phone",
                type: "tel",
                label: "Phone",
                showWhen: (values) => values.contact === "phone",
              },
              {
                name: "code",
                type: "code",
                label: "Code with a send button",
                fullWidth: true,
                send: async () => ({}),
              },
              { name: "document", type: "file", accept: ".pdf", label: "File", fullWidth: true },
              { name: "sample", type: "checkbox", label: "Request a sample", fullWidth: true },
              { name: "confirmed", type: "checkbox", label: "I checked the details", fullWidth: true },
            ],
          },
        ]}
      />
    </ShowcaseSection>
  );
}
