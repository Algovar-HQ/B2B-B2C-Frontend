// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSaveNotifications } from "@/hooks/queries/use-account";
import { notificationsSchema, type NotificationsDetails } from "@/schemas/account.schema";

/** Offers are off until the customer turns them on. */
export default function NotificationsForm({ offers }: NotificationsDetails) {
  return (
    <Form
      schema={notificationsSchema}
      defaultValues={{ offers }}
      mutation={useSaveNotifications()}
      submitLabel="Save notifications"
      sections={[
        {
          fields: [
            { name: "offers", type: "checkbox", label: "News, tips and offers" },
          ],
        },
      ]}
    />
  );
}
