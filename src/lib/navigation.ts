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
  { label: "Favorites", href: "/account/wishlist" },
  { label: "Account settings", href: "/account/settings" },
];

export type AccountSection = {
  label: string;
  /** First page of the section. */
  href: string;
  /** Pages in the column next to the side rail; a `group` title goes above its first page. */
  pages?: { label: string; href: string; group?: string }[];
  /** Other pages of the section without a column of their own; the menu of small screens lists them. */
  more?: { label: string; href: string }[];
};

/**
 * Sections of the customer area, as the reference site groups them: icons in a narrow rail, the pages of the open
 * section in a column next to it, and every section with its name on the dashboard.
 */
export const accountSections: { title?: string; sections: AccountSection[] }[] = [
  { sections: [{ label: "Dashboard", href: "/account" }] },
  {
    title: "Online trading",
    sections: [
      {
        label: "Messages",
        href: "/account/messages",
        more: [{ label: "Quote requests", href: "/account/quotes" }],
      },
      {
        label: "Orders",
        href: "/account/orders",
        pages: [
          { label: "All orders", href: "/account/orders" },
          { label: "Refunds & after-sales", href: "/account/returns" },
          { label: "Coupons & credit", href: "/account/coupons" },
          { label: "Tax information", href: "/account/tax" },
        ],
      },
      {
        label: "Payment",
        href: "/account/payments",
        pages: [{ label: "Payment management", href: "/account/payments", group: "Overview" }],
      },
      {
        label: "Saved & history",
        href: "/account/wishlist",
        pages: [
          { label: "Favorites", href: "/account/wishlist" },
          { label: "Browsing history", href: "/account/history" },
        ],
      },
    ],
  },
  {
    title: "Settings",
    sections: [
      {
        label: "Account settings",
        href: "/account/settings",
        more: [{ label: "Addresses", href: "/account/addresses" }],
      },
    ],
  },
];

/** The section a path of the customer area belongs to. */
export function accountSectionOf(pathname: string) {
  const inside = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  return accountSections
    .flatMap(({ sections }) => sections)
    .find(({ href, pages = [], more = [] }) =>
      href === "/account" ? pathname === href : inside(href) || [...pages, ...more].some((page) => inside(page.href)),
    );
}

/** Pages that open with the large search area. All others have the search in the header bar. */
export const landingPaths = ["/", "/manufacturers", "/worldwide"];
