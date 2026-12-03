import homepage from "@/data/homepage.json";
import type { Product } from "@/types/product";

export type Benefit = {
  title: string;
  description: string;
};

export type Category = {
  name: string;
  image: string;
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
    id: string;
    title: string;
    description: string;
    products: Product[];
  };
};

export const homepageData: HomepageData = homepage;
