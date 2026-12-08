// coding-standard: maintained
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { Paragraph, Text } from "@/components/ui";
import { emailText } from "@/schemas/fields.schema";

type EmailCodeStepProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  /** The page that sends the code, for a visit without a valid `?email=`. */
  startHref: string;
  form: (email: string) => ReactNode;
};

/** The step after a code went to `?email=`: where it went, then the form that takes it. */
export default async function EmailCodeStep({ searchParams, startHref, form }: EmailCodeStepProps) {
  const email = emailText.safeParse((await searchParams).email).data;
  if (!email) redirect(startHref);

  return (
    <>
      <Paragraph>
        We sent a 6-digit code to <Text strong>{email}</Text>.
      </Paragraph>
      {form(email)}
    </>
  );
}
