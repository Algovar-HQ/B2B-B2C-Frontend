// coding-standard: maintained
import { NotFoundMessage } from "@/components/common";

export default function ProductNotFound() {
  return (
    <NotFoundMessage
      title="Product not found"
      text="It may have been removed. Check the address, or browse all products."
      href="/search"
      linkLabel="Browse products"
    />
  );
}
