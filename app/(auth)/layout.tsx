// coding-standard: maintained
import { Logo } from "@/components/layout";

/** Plain chrome without search and menus, so the form is the only task. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="border-b border-border bg-surface">
        <div className="mx-auto max-w-page px-6 py-3">
          <Logo />
        </div>
      </header>
      <main className="mx-auto w-full max-w-md flex-1 px-6 py-8">{children}</main>
    </>
  );
}
