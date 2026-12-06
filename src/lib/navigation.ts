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

/** Links of the account menu in the header. */
export const accountMenu = [
  { label: "My account", href: "/account" },
  { label: "Orders", href: "/account/orders" },
  { label: "Messages", href: "/account/messages" },
  { label: "Quote requests", href: "/account/quotes" },
  { label: "Wishlist", href: "/account/wishlist" },
  { label: "Account settings", href: "/account/settings" },
];

/** Every page of the customer area, for its side menu. */
export const accountNavigation = [
  { title: "Buying", items: accountMenu.slice(0, 5) },
  {
    title: "Features",
    items: [
      { label: "Refunds and after-sales", href: "/account/returns" },
      { label: "Payments and invoices", href: "/account/payments" },
      { label: "Addresses", href: "/account/addresses" },
      { label: "Coupons", href: "/account/coupons" },
      { label: "Browsing history", href: "/account/history" },
      { label: "Tax information", href: "/account/tax" },
    ],
  },
  { title: "Settings", items: accountMenu.slice(5) },
];

/** Pages that open with the large search area. All others have the search in the header bar. */
export const landingPaths = ["/", "/manufacturers", "/worldwide"];
