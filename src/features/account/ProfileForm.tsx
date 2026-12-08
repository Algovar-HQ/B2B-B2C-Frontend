// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSaveProfile } from "@/hooks/queries/use-account";
import { profileSchema, type ProfileDetails } from "@/schemas/account.schema";

export default function ProfileForm({ fullName, phone }: ProfileDetails) {
  return (
    <Form
      schema={profileSchema}
      defaultValues={{ fullName, phone }}
      mutation={useSaveProfile()}
      submitLabel="Save profile"
      sections={[
        {
          columns: 2,
          fields: [
            {
              name: "fullName",
              type: "text",
              label: "Full name",
              inputProps: { autoComplete: "name" },
            },
            {
              name: "phone",
              type: "tel",
              label: "Phone",
              description: "Include the country code",
              inputProps: { autoComplete: "tel" },
            },
          ],
        },
      ]}
    />
  );
}
