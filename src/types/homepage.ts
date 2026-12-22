// coding-standard: maintained
import type { Product } from "@/types/product";

type HomeLink = { label: string; href: string };

/** Greeting strip below the large search, with its quick links. */
export type WelcomeData = { title: string; links: (HomeLink & { icon: "quote" | "customize" | "ranking" | "worldwide" })[] };

type Category = {
  name: string;
  image: string;
  /** Sample data until the category API exists. */
  subcategories: { name: string; image: string }[];
};

/** A group of the category browser: its entry on the left and its round tiles. */
export type CategoryGroup = {
  label: string;
  /** Icon of the entry; the first group, without one, gets a star. */
  image?: string;
  /** Page with everything in the group, linked next to its title. */
  href?: string;
  tiles: (HomeLink & { image: string })[];
};

type TrendingItem = {
  title: string;
  image: string;
};

export type BannerSlide = {
  title: string;
  text: string;
  cta: HomeLink;
  image: string;
  tone: "deal" | "info" | "sell";
};

export type HeroSlide = {
  image: string;
  alt: string;
  href: string;
};

export type HeroAd = {
  image: string;
  alt: string;
  href: string;
};

export type TrustItem = {
  icon: "support" | "verified" | "payment" | "shield" | "shipping";
  title: string;
  description: string;
};

export type PromoBannerCard = {
  image: string;
  alt: string;
  href: string;
};

export type Promotion = {
  eyebrow: string;
  title: string;
  ctaLabel: string;
  href: string;
};

/** One static call to action of the home page. */
export type CtaCard = {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  image: string;
  imageAlt: string;
  href: string;
  /** Puts the picture on the right. */
  reverse?: boolean;
};

export type MarketplaceCtaData = {
  label: string;
  title: string;
  cards: CtaCard[];
};

export type HomepageData = {
  welcome: WelcomeData;
  categories: Category[];
  categoryList: { title: string; viewAll: string };
  discovery: { trending: string; history: string; keepLooking: string; previous: string; next: string };
  trending: TrendingItem[];
  banner: BannerSlide[];
  heroSlides: HeroSlide[];
  heroAds: HeroAd[];
  trustStrip: TrustItem[];
  promoCards: PromoBannerCard[];
  promotion: Promotion;
  cta: MarketplaceCtaData;
  flashSale: {
    title: string;
    /** Sample figures: units sold in the sale, and all units in it. */
    deals: { slug: string; sold: number; total: number }[];
    /** A column for each, in this order. One without products in stock is left out. */
    categories: string[];
  };
  feed: { title: string; end: string; empty: string; browse: string };
  featured: { products: Product[] };
};
