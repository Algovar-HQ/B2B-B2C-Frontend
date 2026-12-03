// coding-standard: maintained
import Link from "next/link";
import { Button, Paragraph, Title } from "@/components/ui";

export default function SupplierNotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-6 text-center">
      <Title level={1}>Supplier not found</Title>
      <Paragraph tone="muted">Check the address, or see all manufacturers.</Paragraph>
      <Button asChild>
        <Link href="/manufacturers">See manufacturers</Link>
      </Button>
    </div>
  );
}
