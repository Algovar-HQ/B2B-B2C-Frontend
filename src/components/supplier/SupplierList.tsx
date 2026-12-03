// coding-standard: maintained
import { Alert, Paragraph } from "@/components/ui";
import type { Supplier } from "@/types/supplier";
import SupplierCard from "./SupplierCard";

export default function SupplierList({ suppliers }: { suppliers: Supplier[] }) {
  return (
    <>
      <Paragraph tone="muted" role="status" className="my-2">
        {suppliers.length} {suppliers.length === 1 ? "supplier" : "suppliers"}
      </Paragraph>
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
