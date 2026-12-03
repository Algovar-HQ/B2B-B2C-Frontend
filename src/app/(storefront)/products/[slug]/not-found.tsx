// coding-standard: maintained
import Link from "next/link";
import { Button, Paragraph, Title } from "@/components/ui";

export default function ProductNotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-6 text-center">
      <Title level={1}>Product not found</Title>
      <Paragraph tone="muted">
        It may have been removed. Check the address, or browse all products.
      </Paragraph>
      <Button asChild>
        <Link href="/search">Browse products</Link>
      </Button>
    </div>
  );
}
