import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/layout";

export default function StorefrontLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
