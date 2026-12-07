// coding-standard: maintained
import { CartHeader, FooterBar } from "@/components/layout";

/** The cart has its own chrome, as on the reference site: one header bar and the gray footer bar. */
export default function CartLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <CartHeader />
      <main className="mx-auto w-full max-w-page flex-1 px-6 pt-8 pb-7 lg:px-10">{children}</main>
      <footer className="mt-auto bg-surface-muted print:hidden">
        <div className="mx-auto max-w-page">
          <FooterBar />
        </div>
      </footer>
    </>
  );
}
