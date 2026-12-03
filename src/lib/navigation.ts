// coding-standard: maintained
/** Reference pages for developers, linked from the `(dev)` layout only. */
export const devNavigation = [
  { label: "Design System", href: "/components" },
  { label: "Architecture", href: "/structure" },
] as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Request a quote", href: "/rfq" },
] as const;

/** Pages that open with the large search area. All others have the search in the header bar. */
export const landingPaths = ["/", "/manufacturers", "/worldwide"];

/** Only pages that exist. Add Help, About and policy pages when they are built. */
export const footerNavigation = [
  {
    title: "Buy",
    links: [
      { label: "All products", href: "/search" },
      { label: "Request a quote", href: "/rfq" },
      { label: "Cart", href: "/cart" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/sign-in" },
      { label: "Create account", href: "/register" },
      { label: "Business account", href: "/business-account" },
      { label: "Wishlist", href: "/wishlist" },
    ],
  },
] as const;
