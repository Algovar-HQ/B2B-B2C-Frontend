// coding-standard: maintained
import { CreditCard, FileText, ReceiptText, TicketPercent } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { AccountCard } from "@/components/layout";
import { ProductList } from "@/components/product";
import { Title } from "@/components/ui";
import { productSearchSchema } from "@/schemas/productSearch.schema";
import { getHistory } from "@/services/history";
import { getProduct, searchProducts } from "@/services/products";
import { getWishlist } from "@/services/wishlist";
import DashboardProfile from "./DashboardProfile";
import DashboardSaved from "./DashboardSaved";

const financeLinks = [
  { label: "Coupons & credit", href: "/account/coupons", icon: TicketPercent },
  { label: "Invoices & receipts", href: "/account/payments", icon: ReceiptText },
  { label: "Cards & accounts", href: "/account/payments", icon: CreditCard },
  { label: "Tax information", href: "/account/tax", icon: FileText },
];

/**
 * Dashboard of the customer area, as on the reference site: the profile with its figures, the orders card (passed in
 * from the orders feature) and payment links on the left; favorites and browsing history on the right; products below.
 */
export default async function AccountOverview({ orders }: { orders: ReactNode }) {
  const [savedSlugs, history, recommended] = await Promise.all([
    getWishlist("product"),
    getHistory(),
    searchProducts(productSearchSchema.parse({})),
  ]);
  const favorites = (await Promise.all(savedSlugs.slice(0, 1).map(getProduct))).filter(
    (product) => product !== undefined,
  );

  return (
    <main className="flex flex-col gap-5 px-2 py-3 lg:py-5 lg:pr-5 lg:pl-0">
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_23.75rem]">
        <div className="flex min-w-0 flex-col gap-5">
          <DashboardProfile />
          {orders}
          <AccountCard title="Payment & financing">
            <ul className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
              {financeLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="flex h-14 items-center justify-center gap-2 rounded-xl bg-surface-muted px-2 text-center hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </AccountCard>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-1">
          <DashboardSaved title="Favorites" href="/account/wishlist" products={favorites} empty="No favorites yet" />
          <DashboardSaved title="Browsing history" href="/account/history" products={history} empty="Nothing viewed yet" />
        </div>
      </div>
      <section>
        <Title level={2} className="mb-4 leading-6.5">Recommended for you</Title>
        <ProductList products={recommended.products} />
      </section>
    </main>
  );
}
