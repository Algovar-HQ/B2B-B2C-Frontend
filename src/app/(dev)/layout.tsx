import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter, ThemeToggle } from "@/components/layout";
import { Badge } from "@/components/ui/badge";
import { devNavigation } from "@/lib/navigation";

export const metadata: Metadata = { robots: { index: false } };

export default function DevReferenceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to storefront
            </Link>
            <Badge variant="outline">Internal reference</Badge>
          </div>
          <nav aria-label="Reference sections" className="flex items-center gap-4 text-sm">
            {devNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-medium text-foreground hover:text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                {item.label}
              </Link>
            ))}
            <ThemeToggle />
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-page flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
