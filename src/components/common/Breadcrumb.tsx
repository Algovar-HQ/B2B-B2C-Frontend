// coding-standard: maintained
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";

/** Path to the page. An entry without `href` is the page itself. */
export default function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 mt-4 flex items-center gap-2 text-xs text-foreground">
      {items.map(({ label, href }, index) => (
        <Fragment key={label}>
          {index > 0 && <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />}
          {href ? (
            <Link
              href={href}
              className="hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {label}
            </Link>
          ) : (
            <span>{label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
