// coding-standard: maintained
export type Product = {
  id: string;
  slug: string;
  title: string;
  image: string;
  imageAlt: string;
  price: string;
  originalPrice?: string;
  discountLabel?: string;
  moq: string;
  /** Sample figure. */
  sold?: string;
  country: string;
  inStock?: boolean;
  /** How long the supplier has sold here, such as "3 yrs". */
  supplierYears?: string;
  /** The supplier passed the marketplace's check. */
  verified?: boolean;
  /** Average of the product's reviews. */
  rating?: number;
  reviewCount?: number;
  /** Share of buyers who ordered again, such as "27%". Sample figure. */
  reorderRate?: string;
  /** Sample flag. */
  freeShipping?: boolean;
};

/** Product plus the plain values that search filters and sorts on. */
export type CatalogProduct = Product & {
  category: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  minOrder: number;
  inStock: boolean;
  /** ISO date the product went on sale here. */
  listedOn: string;
};

/** Product of the search results: its pictures and attributes, and what the card shows of the supplier. */
export type ResultProduct = CatalogProduct &
  Pick<ProductDetail, "images" | "unit" | "specifications" | "certificates"> & {
    supplier?: {
      slug: string;
      name: string;
      type: string;
      years: string;
      verified: boolean;
      /** Average of the reviews of all its products. */
      rating?: number;
      reviewCount: number;
      /** Figures that take turns at the bottom of the card. */
      facts: string[];
    };
  };

/** Everything the product page shows. Prices are already resolved for the viewer. */
export type ProductDetail = CatalogProduct & {
  currency: string;
  /** The first one is the main image. */
  images: {
    src: string;
    alt: string;
    /** The option value this image shows, such as a color. */
    option?: string;
  }[];
  description: string;
  unit: string;
  orderIncrement: number;
  tiers: { minQuantity: number; unitPrice: number }[];
  options: { name: string; values: string[] }[];
  specifications: { name: string; value: string }[];
  packaging: { size: string; weight: string };
  /** Estimated days from order to dispatch, from each quantity on. */
  leadTimes: { minQuantity: number; days: number }[];
  certificates: { name: string; description: string }[];
  coupon: { code: string; amount: number; minimumOrder: number };
};
