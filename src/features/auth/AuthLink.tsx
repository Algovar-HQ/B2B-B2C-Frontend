// coding-standard: maintained
import { Paragraph, TextLink } from "@/components/ui";

type AuthLinkProps = {
  question?: string;
  label: string;
  href: string;
};

/** Link to another auth page, with an optional question before it. */
export default function AuthLink({ question, label, href }: AuthLinkProps) {
  return (
    <Paragraph tone="muted">
      {question}{" "}
      <TextLink href={href}>{label}</TextLink>
    </Paragraph>
  );
}
