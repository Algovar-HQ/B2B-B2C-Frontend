// coding-standard: maintained
import Link from "next/link";
import { Button, Paragraph } from "@/components/ui";

type EmptyStateProps = { text: string; href: string; linkLabel: string };

/** Says that a list is empty and where to go next. */
export default function EmptyState({ text, href, linkLabel }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-4">
      <Paragraph tone="muted">{text}</Paragraph>
      <Button asChild>
        <Link href={href}>{linkLabel}</Link>
      </Button>
    </div>
  );
}
