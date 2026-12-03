// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSaveNotifications } from "@/hooks/use-account";
import { notificationsSchema } from "@/schemas/account.schema";

/** Offers are off until the customer turns them on. */
export default function NotificationsForm() {
  return (
    <Form
      schema={notificationsSchema}
      defaultValues={{ messages: true, quotes: true, offers: false }}
      mutation={useSaveNotifications()}
      submitLabel="Save notifications"
      sections={[
        {
          fields: [
            { name: "messages", type: "checkbox", label: "New messages from suppliers" },
            { name: "quotes", type: "checkbox", label: "New quotes for my requests" },
            { name: "offers", type: "checkbox", label: "News, tips and offers" },
          ],
        },
      ]}
    />
  );
}
