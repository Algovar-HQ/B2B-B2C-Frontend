// coding-standard: maintained
import { Alert } from "@/components/ui";
import type { Supplier } from "@/types/supplier";
import SupplierCard from "./SupplierCard";

export default function SupplierList({ suppliers }: { suppliers: Supplier[] }) {
  return (
    <>
      <p role="status" className="my-2 text-sm text-muted-foreground">
        {suppliers.length} {suppliers.length === 1 ? "supplier" : "suppliers"}
      </p>
      {suppliers.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {suppliers.map((supplier) => (
            <SupplierCard key={supplier.name} supplier={supplier} />
          ))}
        </ul>
      ) : (
        <Alert title="No suppliers found">Try a more general word or remove a filter.</Alert>
      )}
    </>
  );
}
