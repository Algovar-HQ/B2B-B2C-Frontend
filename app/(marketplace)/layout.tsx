// coding-standard: maintained
import { QueryProvider } from "@/components/common";
import { SiteFooter, SiteHeader } from "@/components/layout";

/** Public storefront chrome. Auth and account areas get their own route group and layout. */
export default function MarketplaceLayout({ children }: LayoutProps<"/">) {
  return (
    <QueryProvider>
      <SiteHeader />
      <main className="mx-auto w-full max-w-page flex-1 px-6 py-6">
        {children}
      </main>
      <SiteFooter />
    </QueryProvider>
  );
}
