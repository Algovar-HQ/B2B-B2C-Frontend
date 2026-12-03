// coding-standard: maintained
"use client";

import { z } from "zod";
import { Form } from "@/components/common";
import { useUploadSearch } from "@/hooks/use-sourcing";
import { uploadedFile } from "@/schemas/fields.schema";

// Windows reports a .csv file as application/vnd.ms-excel when Excel is installed.
const kinds = {
  image: {
    file: uploadedFile(
      ["image/jpeg", "image/png", "image/webp"],
      "Choose a JPG, PNG or WebP image.",
    ),
    accept: ".jpg,.jpeg,.png,.webp",
    label: "Product photo",
    description: "JPG, PNG or WebP, up to 5 MB",
  },
  document: {
    file: uploadedFile(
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

export default function UploadSearchForm({ kind }: { kind: keyof typeof kinds }) {
  const { file, accept, label, description } = kinds[kind];

  return (
    <Form
      schema={z.object({ file })}
      defaultValues={{}}
      mutation={useUploadSearch()}
      submitLabel="Find products"
      sections={[
        {
          fields: [
            { name: "file", type: "file", accept, label, description },
          ],
        },
      ]}
    />
  );
}
