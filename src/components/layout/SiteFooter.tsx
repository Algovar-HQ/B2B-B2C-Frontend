// coding-standard: maintained
import Link from "next/link";
import { Title } from "@/components/ui";
import { footerNavigation } from "@/lib/navigation";
import Logo from "./Logo";

/** Footer of the marketplace layout: site name and link columns. */
export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border print:hidden">
      <div className="mx-auto flex max-w-page flex-wrap gap-x-16 gap-y-6 px-6 py-6">
        <Logo />
        {footerNavigation.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <Title level={5} as="h2">{title}</Title>
            <ul>
              {links.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
