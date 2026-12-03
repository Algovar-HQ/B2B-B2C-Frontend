// coding-standard: maintained
import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductDetails, ProductSkeleton } from "@/components/product-detail";
import { getProduct, getProductSlugs } from "@/lib/data/products";

type ProductPageProps = PageProps<"/products/[slug]">;

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product not found — B2B / B2C" };
  return {
    title: `${product.title} — B2B / B2C`,
    description: product.description,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
