// coding-standard: maintained
import { SiteFooter, SiteHeader } from "@/components/layout";
import { SignInPrompt } from "@/features/auth";
import { ChatHost } from "@/features/chat";

/** Auth pages share the storefront header and footer so visitors can navigate back easily. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <SiteFooter />
      <ChatHost signIn={<SignInPrompt />} />
    </>
  );
}
