// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useAskAiMode } from "@/hooks/useSourcing";
import { aiModeSchema } from "@/lib/schemas/sourcing";

export default function AiModeForm() {
  return (
    <Form
      schema={aiModeSchema}
      defaultValues={{ prompt: "" }}
      mutation={useAskAiMode()}
      submitLabel="Find products"
      sections={[
        {
          fields: [
            {
              name: "prompt",
              type: "textarea",
              label: "What do you want to source?",
              description: "For example: 500 cotton tote bags with a two-color logo, under 3 USD each",
            },
          ],
        },
      ]}
    />
  );
}
