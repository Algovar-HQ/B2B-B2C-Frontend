// coding-standard: maintained
import type { ProductDetail } from "@/types/product";

/** Structured data for search engines. */
export default function ProductJsonLd({ product }: { product: ProductDetail }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    brand: { "@type": "Brand", name: product.brand },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: product.currency,
      lowPrice: product.minPrice,
      highPrice: product.maxPrice,
      availability: `https://schema.org/${product.inStock ? "InStock" : "OutOfStock"}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps product text from closing the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
