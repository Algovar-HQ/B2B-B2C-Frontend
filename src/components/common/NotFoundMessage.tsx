// coding-standard: maintained
import Link from "next/link";
import { Button, Paragraph, Title } from "@/components/ui";

type NotFoundMessageProps = { title: string; text: string; href: string; linkLabel: string };

/** Content of a `not-found.tsx`. */
export default function NotFoundMessage({ title, text, href, linkLabel }: NotFoundMessageProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-6 text-center">
      <Title level={1}>{title}</Title>
      <Paragraph tone="muted">{text}</Paragraph>
      <Button asChild>
        <Link href={href}>{linkLabel}</Link>
      </Button>
    </div>
  );
}
