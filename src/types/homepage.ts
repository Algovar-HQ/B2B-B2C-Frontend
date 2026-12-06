// coding-standard: maintained
import type { Product } from "@/types/product";

export type Benefit = {
  title: string;
  description: string;
};

export type Category = {
  name: string;
  image: string;
  /** Sample data until the category API exists. */
  subcategories: { name: string; image: string }[];
};

export type TrendingItem = {
  label: string;
  title: string;
  image: string;
};

export type Promotion = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
};

export type HomepageData = {
  benefits: Benefit[];
  categories: Category[];
  trending: TrendingItem[];
  promotion: Promotion;
  featured: {
    title: string;
    description: string;
    products: Product[];
  };
};
