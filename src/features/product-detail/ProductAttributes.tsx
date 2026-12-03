// coding-standard: maintained
import { BadgeCheck } from "lucide-react";
import { AttributeTable } from "@/components/common";
import { Badge, Paragraph, Title } from "@/components/ui";
import { formatQuantity } from "@/lib/formatQuantity";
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
          { name: "Minimum order", value: formatQuantity(minOrder, unit) },
          {
            name: "Order steps",
            value:
              orderIncrement > 1
                ? `${formatQuantity(orderIncrement, unit)} at a time`
                : "Any quantity from the minimum",
          },
          { name: "Package size", value: packaging.size },
          { name: "Package weight", value: packaging.weight },
        ]}
      />

      <details className="border-y border-border py-4">
        <Title
          level={4}
          as="summary"
          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-ring"
        >
          Lead time <Badge>Sample data</Badge>
        </Title>
        <div className="mt-3">
          <AttributeTable
            title="Estimated days from order to dispatch"
            items={leadTimes.map(({ minQuantity, days }) => ({
              name: `From ${formatQuantity(minQuantity, unit)}`,
              value: `${days} days`,
            }))}
          />
        </div>
      </details>

      {certificates.length > 0 && (
        <>
          <Title level={4} as="h3" className="mt-6">
            Certificates <Badge>Sample data</Badge>
          </Title>
          <ul className="mt-3 flex flex-wrap gap-3">
            {certificates.map(({ name, description }) => (
              <li
                key={name}
                className="flex items-center gap-3 rounded-control bg-surface-muted p-3 text-sm"
              >
                <BadgeCheck aria-hidden="true" className="size-6 text-primary" />
                <div>
                  <Paragraph strong>{name}</Paragraph>
                  <Paragraph size="xs" tone="muted">{description}</Paragraph>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
