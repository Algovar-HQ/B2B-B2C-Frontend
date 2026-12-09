// coding-standard: maintained
"use client";

import { Form } from "@/components/common";
import { useSaveNotifications } from "@/hooks/queries/use-account";
import { notificationsSchema } from "@/schemas/account.schema";

/** `offers` is the saved choice: off until the customer turns it on. */
export default function NotificationsForm({ offers = false }: { offers?: boolean }) {
  return (
    <Form
      schema={notificationsSchema}
      defaultValues={{ messages: true, quotes: true, offers }}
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
