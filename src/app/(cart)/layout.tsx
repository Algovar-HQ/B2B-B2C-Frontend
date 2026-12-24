// coding-standard: maintained
import { SiteFooter, SiteHeader } from "@/components/layout";
import { SignInPrompt } from "@/features/auth";
import { ChatHost } from "@/features/chat";

/** Cart shares the storefront header and footer chrome. */
export default function CartLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-page flex-1 px-6 pt-8 pb-7 lg:px-10">{children}</main>
      <SiteFooter />
      <ChatHost signIn={<SignInPrompt />} />
    </>
  );
}
