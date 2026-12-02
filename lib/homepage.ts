import homepage from "@/data/homepage.json";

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

export type Product = {
  id: string;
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
};

export type Promotion = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
};

export type HomepageData = {
  shell: {
    topBanner: { message: string; ctaLabel: string };
    deliverTo: string;
    language: string;
    utilityLinks: string[];
    accountLinks: string[];
    primaryLinks: string[];
    secondaryLinks: string[];
    tabs: string[];
    search: {
      placeholder: string;
      suggestions: string[];
      tools: string[];
      buttonLabel: string;
    };
  };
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
