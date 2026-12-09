// coding-standard: maintained
"use client";

import { z } from "zod";
import { Form } from "@/components/common";
import { useUploadSearch } from "@/hooks/use-sourcing";
import { uploadSearchKinds } from "@/schemas/sourcing.schema";

/** The file search form of its page. */
export default function UploadSearchForm() {
  const { file, accept, label, description } = uploadSearchKinds.document;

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
