// coding-standard: maintained
import Link from "next/link";
import { buttonClassName } from "@/components/ui";

export default function ProductNotFound() {
  return (
    <div className="flex flex-col items-center gap-4 py-6 text-center">
      <h1 className="text-2xl font-semibold">Product not found</h1>
      <p className="text-sm text-muted-foreground">
        It may have been removed. Check the address, or browse all products.
      </p>
      <Link href="/search" className={buttonClassName}>
        Browse products
      </Link>
    </div>
  );
}
