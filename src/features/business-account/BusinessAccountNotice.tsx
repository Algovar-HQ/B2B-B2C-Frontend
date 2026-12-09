// coding-standard: maintained
"use client";

import Link from "next/link";
import SignOutButton from "@/components/layout/SignOutButton";
import { Button, Paragraph, Title } from "@/components/ui";

/** A signed-in account that does not apply here: its business is set up, or it is a customer account. */
export default function BusinessAccountNotice({ hasBusiness }: { hasBusiness: boolean }) {
  if (hasBusiness) {
    return (
      <div className="flex flex-col items-start gap-4">
        <Title level={1}>Your business account is set up</Title>
        <Paragraph tone="muted">See its details and its review in your account settings.</Paragraph>
        <Button asChild>
          <Link href="/account/settings">Account settings</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-4">
      <Title level={1}>Open a business account</Title>
      <Paragraph tone="muted">
        You are signed in with a customer account. A business account needs its own email address:
        sign out, then apply with it.
      </Paragraph>
      <SignOutButton stay className="px-0" />
    </div>
  );
}
