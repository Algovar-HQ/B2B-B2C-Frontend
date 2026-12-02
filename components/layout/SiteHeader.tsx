import Link from "next/link";
import { navigation } from "@/lib/navigation";

/**
 * Shared layout component. Rendered by app/layout.tsx, not by individual pages.
 */
export default function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-semibold tracking-tight">
          B2B / B2C
        </Link>
        <nav className="flex gap-5 text-sm text-muted-foreground">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
