// coding-standard: maintained
export const navigation = [
  { label: "Home", href: "/" },
  { label: "Request a quote", href: "/rfq" },
] as const;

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
    ],
  },
] as const;
