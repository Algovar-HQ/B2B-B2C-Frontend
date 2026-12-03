// coding-standard: maintained
import { BadgeCheck } from "lucide-react";
import { AttributeTable } from "@/components/common";
import { Badge } from "@/components/ui";
import type { ProductDetail } from "@/types/product";

type ProductAttributesProps = {
  product: ProductDetail;
  attributes: { name: string; value: string }[];
};

/** Everything about the product and how it is ordered, packed and certified. */
export default function ProductAttributes({ product, attributes }: ProductAttributesProps) {
  const { unit, minOrder, orderIncrement, packaging, leadTimes, certificates } = product;

  return (
    <>
      <AttributeTable title="Key attributes" items={attributes} />
      <AttributeTable
        title="Ordering and packaging"
        items={[
          { name: "Selling unit", value: unit },
          { name: "Minimum order", value: `${minOrder} ${unit}s` },
          {
            name: "Order steps",
            value:
              orderIncrement > 1
                ? `${orderIncrement} ${unit}s at a time`
                : "Any quantity from the minimum",
          },
          { name: "Package size", value: packaging.size },
          { name: "Package weight", value: packaging.weight },
        ]}
      />

      <details className="border-y border-border py-4">
        <summary className="cursor-pointer text-base font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-ring">
          Lead time <Badge>Sample data</Badge>
        </summary>
        <div className="mt-3">
          <AttributeTable
            title="Estimated days from order to dispatch"
            items={leadTimes.map(({ minQuantity, days }) => ({
              name: `From ${minQuantity} ${unit}s`,
              value: `${days} days`,
            }))}
          />
        </div>
      </details>

      {certificates.length > 0 && (
        <>
          <h3 className="mt-6 text-base font-semibold text-foreground">
            Certificates <Badge>Sample data</Badge>
          </h3>
          <ul className="mt-3 flex flex-wrap gap-3">
            {certificates.map(({ name, description }) => (
              <li
                key={name}
                className="flex items-center gap-3 rounded-control bg-surface-muted p-3 text-sm"
              >
                <BadgeCheck aria-hidden="true" className="size-6 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">{name}</p>
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
