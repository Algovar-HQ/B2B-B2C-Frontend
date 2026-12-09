// coding-standard: maintained
import { SiteFooter, SiteHeader } from "@/components/layout";
import { SignInPrompt } from "@/features/auth";
import { ChatHost } from "@/features/chat";

/** Public storefront chrome. Auth and account areas get their own route group and layout. */
export default function MarketplaceLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-page flex-1 px-6 py-6 lg:px-10">
        {children}
      </main>
      <SiteFooter />
      <ChatHost signIn={<SignInPrompt />} />
    </>
  );
}
