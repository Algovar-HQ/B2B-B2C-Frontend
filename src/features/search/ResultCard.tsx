// coding-standard: maintained
import { ScanSearch } from "lucide-react";
import Link from "next/link";
import { HoverGallery } from "@/components/common";
import CountryFlag from "@/components/common/CountryFlag";
import { ChatButton } from "@/components/supplier";
import { Paragraph, Text, Title } from "@/components/ui";
import { chatProduct } from "@/lib/chatTopics";
import { formatQuantity } from "@/lib/formatQuantity";
import { searchHref } from "@/lib/searchHref";
import type { ResultProduct } from "@/types/product";
import type { SearchText } from "@/types/searchText";
import CompareToggle from "./CompareToggle";
import FactTicker from "./FactTicker";

type ResultCardProps = { product: ResultProduct; query: string; text: SearchText["card"] };

/** The words of the search in bold, as the reference site shows them. */
function Highlighted({ title, query }: { title: string; query: string }) {
  const words = query.split(/\s+/).filter(Boolean).map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!words.length) return title;
  return title.split(new RegExp(`(${words.join("|")})`, "gi")).map((part, index) =>
    index % 2 ? <strong key={index} className="font-semibold">{part}</strong> : part,
  );
}

/** Product of the search results: pictures, price, minimum order, the supplier and its figures, and Chat now. */
export default function ResultCard({ product, query, text }: ResultCardProps) {
  const supplier = product?.supplier;

  return (
    <article className="group relative flex w-full flex-col rounded-popup bg-(image:--surface-result-card) pb-3">
      <HoverGallery
        images={product?.images}
        text={text}
        className="aspect-square rounded-popup"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
      >
        <CompareToggle
          label={text?.select}
          item={{ slug: product?.slug, title: product?.title, image: product?.image, price: product?.price }}
        />
        <Link
          href={searchHref({ category: product?.category })}
          aria-label={`${text?.similar} ${product?.title}`}
          className="absolute bottom-3 left-3 z-10 flex size-9 items-center justify-center rounded-full bg-surface text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
        >
          <ScanSearch aria-hidden="true" className="size-5" />
        </Link>
      </HoverGallery>

      <div className="flex flex-1 flex-col px-1">
        <Title level={5} as="h3" className="mt-2 line-clamp-3 h-13.5 leading-4.5 font-normal">
          <Link
            href={`/products/${product?.slug}`}
            className="after:absolute after:inset-0 after:rounded-popup focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ring"
          >
            <Highlighted title={product?.title ?? ""} query={query} />
          </Link>
        </Title>

        {/* The row of the offer stays when empty, so the prices of a row of cards line up. */}
        <Paragraph className="h-4.5 leading-4.5">
          {product?.originalPrice && <Text tone="subtle" className="line-through">{product?.originalPrice}</Text>}{" "}
          {product?.discountLabel && <Text strong className="text-accent-solid">{product?.discountLabel}</Text>}
        </Paragraph>
        <Paragraph size="xl" strong className="mt-2 leading-6.5">{product?.price}</Paragraph>
        <Paragraph className="leading-4.5">
          {text?.minOrder} {formatQuantity(product?.minOrder, product?.unit)}{" "}
          {product?.sold && <Text tone="subtle">{product?.sold}</Text>}
        </Paragraph>
        {!product?.inStock && (
          <Paragraph size="xs" tone="accent" strong>
            Out of stock
          </Paragraph>
        )}

        {supplier && (
          <>
            <Link
              href={`/suppliers/${supplier?.slug}`}
              className="relative z-10 mt-0.5 truncate text-xs leading-4 text-subtle underline hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              {supplier?.name}
            </Link>
            <Paragraph size="xs" tone="subtle" className="mt-0.5 flex flex-wrap items-center gap-x-1.5 leading-4">
              <span className="whitespace-nowrap">{supplier?.years}</span>
              <CountryFlag code={product?.country} className="h-2.75 w-4" />
              {product?.country}
              {supplier?.rating !== undefined && (
                <>
                  <Text className="text-foreground">{supplier?.rating?.toFixed(1)}/5.0</Text>({supplier?.reviewCount})
                </>
              )}
            </Paragraph>
          </>
        )}

        <div className="mt-auto pt-2">
          <ChatButton
            pill
            contact={{ slug: supplier?.slug ?? product?.slug, name: supplier?.name ?? product?.title }}
            product={chatProduct(product)}
            className="w-full max-w-39"
          />
        </div>
      </div>

      {supplier && <FactTicker facts={supplier?.facts} />}
    </article>
  );
}
