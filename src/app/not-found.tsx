// coding-standard: maintained
import Link from "next/link";
import { Button, Paragraph, Title } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-6 text-center">
      <Title level={1}>Page not found</Title>
      <Paragraph tone="muted">
        Check the address, or go back to the marketplace.
      </Paragraph>
      <Button asChild>
        <Link href="/">Go to homepage</Link>
      </Button>
    </main>
  );
}
