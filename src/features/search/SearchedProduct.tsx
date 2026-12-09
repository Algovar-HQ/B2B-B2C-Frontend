// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { ChatButton } from "@/components/supplier";
import { Paragraph, Text, Title } from "@/components/ui";
import { chatProduct } from "@/lib/chatTopics";
import { formatQuantity } from "@/lib/formatQuantity";
import { sanitize } from "@/lib/utils";
import type { ResultProduct } from "@/types/product";
import type { SearchText } from "@/types/searchText";
import ResultSupplier from "./ResultSupplier";

type SearchedProductProps = { product: ResultProduct; title: string; text: SearchText["card"] };

/** The product an image search started from, in a gray box above its results, with Chat now on the right. */
export default function SearchedProduct({ product, title, text }: SearchedProductProps) {
  const supplier = product?.supplier;
  const certificates = sanitize(product?.certificates, "array").map((certificate) => certificate?.name);

  return (
    <section className="mb-6 rounded-popup border border-border bg-surface-muted px-5 pt-4 pb-5">
      <Title level={2} className="text-xl leading-6.5 font-medium">{title}</Title>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Image
          src={product?.image}
          alt={product?.imageAlt}
          width={160}
          height={160}
          className="size-40 shrink-0 rounded-popup bg-media object-cover"
        />
        <div className="flex min-w-0 flex-1 flex-col">
          {certificates.length > 0 && (
            <Paragraph size="xs" strong className="leading-4.5 text-primary-text">{certificates.join(" · ")}</Paragraph>
          )}
          <Link href={`/products/${product?.slug}`} className="mt-1 line-clamp-2 text-base leading-5.5 hover:underline focus-visible:outline-2 focus-visible:outline-ring">
            {product?.title}
          </Link>
          <Paragraph strong className="mt-2 text-2xl leading-8">{product?.price}</Paragraph>
          <Paragraph className="text-base leading-5.5">
            {text?.minOrder} {formatQuantity(product?.minOrder, product?.unit)}{" "}
            {product?.sold && <Text tone="subtle">{product?.sold}</Text>}
          </Paragraph>
          {supplier && <ResultSupplier supplier={supplier} country={product?.country} />}
        </div>
        <ChatButton
          pill
          contact={{ slug: supplier?.slug ?? product?.slug, name: supplier?.name ?? product?.title }}
          product={chatProduct(product)}
          className="w-full shrink-0 sm:w-40"
        />
      </div>
    </section>
  );
}
