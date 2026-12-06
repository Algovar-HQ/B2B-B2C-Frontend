// coding-standard: maintained
import { BadgeCheck, ChevronDown } from "lucide-react";
import Link from "next/link";
import { AttributeTable } from "@/components/common";
import { ChatButton } from "@/components/supplier";
import { Badge, Paragraph, Text, Title } from "@/components/ui";
import { formatQuantity } from "@/lib/formatQuantity";
import { sanitize } from "@/lib/utils";
import type { ProductDetail } from "@/types/product";
import type { Supplier } from "@/types/supplier";

type ProductAttributesProps = {
  product: ProductDetail;
  attributes: { name: string; value: string }[];
  /** What the product can be customized with, such as logo printing. */
  customization: string[];
  supplier?: Pick<Supplier, "name" | "responseTime">;
};

const blockTitleClassName = "text-xl leading-6.5 font-bold";

/**
 * Everything about the product and how it is ordered, packed, customized and certified, in the order of the reference
 * site: the key attributes, packaging and delivery, lead time that opens, customization and certificates.
 */
export default function ProductAttributes({ product, attributes, customization, supplier }: ProductAttributesProps) {
  const { unit, minOrder, orderIncrement, packaging, slug } = product;
  const certificates = sanitize(product?.certificates, "array");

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
          <span className="flex items-center gap-2">
            Lead time <Badge variant="outline">Sample data</Badge>
          </span>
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

      {customization.length > 0 && (
        <section className="mt-8">
          <Title level={3} className={`${blockTitleClassName} leading-7.5`}>Customization options</Title>
          <ul className="mt-6 flex flex-col gap-2">
            {customization.map((option) => (
              <li key={option}>
                <Paragraph className="text-base leading-5">
                  {option} <Text tone="subtle">(ask the supplier for the price)</Text>
                </Paragraph>
              </li>
            ))}
          </ul>
          <Link
            href={`/rfq?product=${slug}`}
            className="mt-3 inline-block text-sm underline focus-visible:outline-2 focus-visible:outline-ring"
          >
            View details
          </Link>
          {supplier && (
            <div className="mt-5">
              <ChatButton pill {...supplier} className="w-43 font-bold" />
            </div>
          )}
        </section>
      )}

      {certificates.length > 0 && (
        <section className="mt-8">
          <Title level={3} className={`flex items-center gap-2 ${blockTitleClassName}`}>
            Certificates <Badge variant="outline">Sample data</Badge>
          </Title>
          <ul className="mt-4 flex flex-wrap gap-3">
            {certificates.map((certificate) => (
              <li
                key={certificate?.name}
                className="flex items-center gap-3 rounded-xl bg-surface-muted p-3 text-sm"
              >
                <BadgeCheck aria-hidden="true" className="size-6 text-good" />
                <div>
                  <Paragraph strong>{certificate?.name}</Paragraph>
                  <Paragraph size="xs" tone="muted">{certificate?.description}</Paragraph>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
