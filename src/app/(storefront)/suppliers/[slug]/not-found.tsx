// coding-standard: maintained
import { NotFoundMessage } from "@/components/common";

export default function SupplierNotFound() {
  return (
    <NotFoundMessage
      title="Supplier not found"
      text="Check the address, or see all manufacturers."
      href="/manufacturers"
      linkLabel="See manufacturers"
    />
  );
}
