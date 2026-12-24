// coding-standard: maintained
import { ChevronDown } from "lucide-react";
import { AttributeTable } from "@/components/common";
import { Title } from "@/components/ui";
import { formatQuantity } from "@/lib/formatQuantity";
import { sanitize } from "@/lib/utils";
import type { ProductDetail } from "@/types/product";

type ProductAttributesProps = {
  product: ProductDetail;
  attributes: { name: string; value: string }[];
};

const blockTitleClassName = "text-xl leading-6.5 font-bold";

/**
 * Everything about the product and how it is ordered, packed, and lead time in the order of the reference site.
 */
export default function ProductAttributes({ product, attributes }: ProductAttributesProps) {
  const { unit, minOrder, orderIncrement, packaging } = product;

  return (
    <>
      <AttributeTable items={attributes} />
      <AttributeTable
        title="Packaging and delivery"
        items={[
          { name: "Selling unit", value: unit },
          { name: "Minimum order", value: formatQuantity(minOrder, unit) },
          {
            name: "Order steps",
            value:
              orderIncrement > 1
                ? `${formatQuantity(orderIncrement, unit)} at a time`
                : "Any quantity from the minimum",
          },
          { name: "Package size", value: packaging?.size },
          { name: "Package weight", value: packaging?.weight },
        ]}
      />

      <details className="group border-y border-border py-4">
        <Title
          level={3}
          as="summary"
          className={`flex cursor-pointer list-none items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden ${blockTitleClassName}`}
        >
          <span>Lead time</span>
          <ChevronDown aria-hidden="true" className="size-6 transition-transform duration-fast group-open:rotate-180" />
        </Title>
        <div className="mt-4">
          <AttributeTable
            title="Estimated days from order to dispatch"
            items={sanitize(product?.leadTimes, "array").map((leadTime) => ({
              name: `From ${formatQuantity(leadTime?.minQuantity, unit)}`,
              value: `${leadTime?.days} days`,
            }))}
          />
        </div>
      </details>
    </>
  );
}
