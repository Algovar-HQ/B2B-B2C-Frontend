// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSaveProfile } from "@/hooks/queries/use-account";
import { sanitize } from "@/lib/utils";
import { profileSchema, type ProfileDetails } from "@/schemas/account.schema";

type Option = { value: string; label: string };

type ProfileFormProps = ProfileDetails & { countries?: Option[]; timeZones?: Option[] };

export default function ProfileForm({ countries, timeZones, ...profile }: ProfileFormProps) {
  return (
    <Form
      schema={profileSchema}
      defaultValues={profile}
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
              name: "country",
              type: "select",
              label: "Country or region",
              placeholder: "Not set",
              options: sanitize(countries, "array"),
              inputProps: { autoComplete: "country" },
            },
            {
              name: "phone",
              type: "tel",
              label: "Phone",
              description: "Include the country code",
              inputProps: { autoComplete: "tel" },
            },
            {
              name: "phoneCountry",
              type: "select",
              label: "Country of the phone number",
              placeholder: "Not set",
              options: sanitize(countries, "array"),
            },
            {
              name: "timeZone",
              type: "select",
              label: "Time zone",
              placeholder: "Not set",
              options: sanitize(timeZones, "array"),
            },
          ],
        },
      ]}
    />
  );
}
