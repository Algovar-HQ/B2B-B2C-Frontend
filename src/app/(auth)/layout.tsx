// coding-standard: maintained
import { Logo } from "@/components/layout";
import { SignInPrompt } from "@/features/auth";
import { ChatHost } from "@/features/chat";

/** Plain chrome without search and menus, so the form is the only task. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="border-b border-border bg-surface">
        <div className="mx-auto max-w-page px-6 py-3">
          <Logo />
        </div>
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
      <ChatHost signIn={<SignInPrompt />} />
    </>
  );
}
