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
  /** Sample figure, shown on the product page only. */
  sold?: string;
  country: string;
  inStock?: boolean;
  supplier?: string;
};

/** Product plus the plain values that search filters and sorts on. */
export type CatalogProduct = Product & {
  category: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  minOrder: number;
  inStock: boolean;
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
