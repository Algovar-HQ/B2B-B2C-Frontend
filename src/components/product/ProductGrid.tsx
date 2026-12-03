// coding-standard: maintained
import { Paragraph, TextLink, Title } from "@/components/ui";
import type { Product } from "@/types/product";
import ProductList from "./ProductList";

type ProductGridProps = {
  title: string;
  description: string;
  products: Product[];
  /** Target of "View all". */
  href?: string;
};

export default function ProductGrid({
  title,
  description,
  products,
  href = "/search",
}: ProductGridProps) {
  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Title level={2}>{title}</Title>
          <Paragraph tone="muted" className="mt-1">{description}</Paragraph>
        </div>
        <TextLink href={href} size="sm" aria-label={`View all: ${title}`}>
          View all
        </TextLink>
      </div>

      <ProductList products={products} />
    </section>
  );
}
