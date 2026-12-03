// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { Input } from "@/components/ui";
import { createUploadSchema } from "@/lib/schemas/sourcing";

// Windows reports a .csv file as application/vnd.ms-excel when Excel is installed.
const kinds = {
  image: {
    schema: createUploadSchema(
      ["image/jpeg", "image/png", "image/webp"],
      "Choose a JPG, PNG or WebP image.",
    ),
    accept: ".jpg,.jpeg,.png,.webp",
    label: "Product photo",
    description: "JPG, PNG or WebP, up to 5 MB",
  },
  document: {
    schema: createUploadSchema(
      [
        "application/pdf",
        "text/csv",
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      ],
      "Choose a PDF, CSV or Excel file.",
    ),
    accept: ".pdf,.csv,.xls,.xlsx",
    label: "Product list or specification",
    description: "PDF, CSV or Excel, up to 5 MB",
  },
};

/** The file stays in the browser until a search API exists. */
async function notAvailable() {
  return { error: "This search is not available yet. Your file was not uploaded." };
}

export default function UploadSearchForm({ kind }: { kind: keyof typeof kinds }) {
  const { schema, accept, label, description } = kinds[kind];

  return (
    <Form
      schema={schema}
      defaultValues={{}}
      action={notAvailable}
      submitLabel="Find products"
      sections={[
        {
          fields: [
            {
              name: "file",
              type: "custom",
              label,
              description,
              render: ({ id, onBlur, onChange, ...aria }) => (
                <Input
                  id={id}
                  type="file"
                  accept={accept}
                  className="py-2"
                  onBlur={onBlur}
                  onChange={(event) => onChange(event.target.files?.[0])}
                  aria-invalid={aria["aria-invalid"]}
                  aria-describedby={aria["aria-describedby"]}
                />
              ),
            },
          ],
        },
      ]}
    />
  );
}
