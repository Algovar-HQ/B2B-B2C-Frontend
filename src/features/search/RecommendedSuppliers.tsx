// coding-standard: maintained
import { Check, ChevronRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ChatButton } from "@/components/supplier";
import { Badge, Paragraph, Text, TextLink, Title } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import { formatQuantity } from "@/lib/formatQuantity";
import { searchHref } from "@/lib/searchHref";
import { matchesQuery } from "@/services/products";
import type { Supplier } from "@/types/supplier";
import type { SearchText } from "@/types/searchText";
import SupplierFeedback from "./SupplierFeedback";

type RecommendedSuppliersProps = {
  suppliers: Supplier[];
  query: string;
  text: SearchText["suppliers"];
  /** "Min. order:", as on the result cards. */
  minOrderLabel: string;
};

const SHOWN = 3;
const PRODUCTS_SHOWN = 3;

/** Below the results: suppliers with matching products, three of their products each, and a question about them. */
export default function RecommendedSuppliers({ suppliers, query, text, minOrderLabel }: RecommendedSuppliersProps) {
  return (
    <section aria-labelledby="recommended-suppliers" className="mt-10">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Title level={2} id="recommended-suppliers" className="flex items-center gap-2 leading-6.5">
          <Sparkles aria-hidden="true" className="size-6 fill-cta text-cta" />
          {text.title}
        </Title>
        <TextLink href={searchHref({ q: query, tab: "suppliers" })} className="inline-flex items-center text-base text-foreground underline">
          {text.more}
          <ChevronRight aria-hidden="true" className="size-4" />
        </TextLink>
        <Badge variant="outline">Sample data</Badge>
        <div className="ml-auto">
          <SupplierFeedback text={text} />
        </div>
      </div>
      <ul className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {suppliers.slice(0, SHOWN).map((supplier) => {
          const matching = supplier.products.filter((product) => matchesQuery(product, query)).length;
          return (
            <li key={supplier.slug} className="rounded-xl border border-menu-deal-border bg-linear-to-br from-menu-deal to-surface p-4">
              <div className="flex items-center gap-3">
                <div className="min-w-0 flex-1">
                  <Title level={4} as="h3" className="truncate text-lg">
                    <Link href={`/suppliers/${supplier.slug}`} className="hover:underline focus-visible:outline-2 focus-visible:outline-ring">
                      {supplier.name}
                    </Link>
                  </Title>
                  <Paragraph size="xs" tone="muted">
                    {supplier.type} · {supplier.years} · {countryName(supplier.country)}
                  </Paragraph>
                </div>
                <ChatButton pill name={supplier.name} responseTime={supplier.responseTime} />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Text size="xs" className="inline-flex items-center gap-1 rounded-sm bg-menu-deal-border/50 px-2 py-1">
                  <Check aria-hidden="true" className="size-3.5 text-primary" />
                  {matching} {text.matches}
                </Text>
                {supplier.capabilities.map((capability) => (
                  <Text key={capability} size="xs" className="rounded-sm bg-menu-deal-border/50 px-2 py-1">
                    {capability}
                  </Text>
                ))}
              </div>
              <ul className="mt-4 grid grid-cols-3 gap-2">
                {supplier.products.slice(0, PRODUCTS_SHOWN).map((product) => (
                  <li key={product.slug}>
                    <Link href={`/products/${product.slug}`} className="block focus-visible:outline-2 focus-visible:outline-ring">
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        width={114}
                        height={114}
                        className="aspect-square w-full rounded-lg bg-media object-cover"
                      />
                      <Text size="sm" strong className="mt-2 block truncate">{product.price}</Text>
                      <Text size="xs" tone="muted" className="block truncate">
                        {minOrderLabel} {formatQuantity(product.minOrder, product.unit)}
                      </Text>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
