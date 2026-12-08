// coding-standard: maintained
"use client";

import { z } from "zod";
import { Form } from "@/components/common";
import { useUploadSearch } from "@/hooks/queries/use-sourcing";
import { uploadSearchKinds } from "@/schemas/sourcing.schema";

export default function UploadSearchForm({ kind }: { kind: keyof typeof uploadSearchKinds }) {
  const { file, accept, label, description } = uploadSearchKinds[kind];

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
