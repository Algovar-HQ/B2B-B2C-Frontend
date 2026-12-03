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
  badge?: string;
  moq: string;
  sold?: string;
  years: string;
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

export type PriceTier = { minQuantity: number; unitPrice: number };

/** Everything the product page shows. Prices are already resolved for the viewer. */
export type ProductDetail = CatalogProduct & {
  currency: string;
  description: string;
  unit: string;
  orderIncrement: number;
  tiers: PriceTier[];
  options: { name: string; values: string[] }[];
  specifications: { name: string; value: string }[];
};
