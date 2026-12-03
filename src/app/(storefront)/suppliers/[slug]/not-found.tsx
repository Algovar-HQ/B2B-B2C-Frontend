// coding-standard: maintained
import Link from "next/link";
import { Button } from "@/components/ui";

export default function SupplierNotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-6 text-center">
      <h1 className="text-2xl font-semibold">Supplier not found</h1>
      <p className="text-sm text-muted-foreground">Check the address, or see all manufacturers.</p>
      <Button asChild>
        <Link href="/manufacturers">See manufacturers</Link>
      </Button>
    </div>
  );
}
