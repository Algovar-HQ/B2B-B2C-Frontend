// coding-standard: maintained
import { RevealOnScroll } from "@/components/common";
import { Alert, Paragraph } from "@/components/ui";
import type { Supplier } from "@/types/supplier";
import SupplierCard from "./SupplierCard";

type SupplierListProps = {
  suppliers: Supplier[];
  /** Shows this many at first and more while scrolling down. All at once without it. */
  batch?: number;
};

export default function SupplierList({ suppliers, batch = suppliers.length }: SupplierListProps) {
  return (
    <>
      <Paragraph tone="muted" role="status" className="my-2">
        {suppliers.length} {suppliers.length === 1 ? "supplier" : "suppliers"}
      </Paragraph>
      {suppliers.length > 0 ? (
        <RevealOnScroll batch={batch} className="flex flex-col gap-5">
          {suppliers.map((supplier) => (
            <SupplierCard key={supplier.name} supplier={supplier} />
          ))}
        </RevealOnScroll>
      ) : (
        <Alert title="No suppliers found">Try a more general word or remove a filter.</Alert>
      )}
    </>
  );
}
