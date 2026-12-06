// coding-standard: maintained
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { siteData } from "@/lib/site";

/** Help Center: one card per topic. */
export default function HelpPanel() {
  return (
    <ul className="grid grid-cols-3 gap-x-10 gap-y-3">
      {siteData.menus.help.map(({ label, href }) => (
        <li key={label}>
          <Link
            href={href}
            className="flex h-13 items-center justify-between gap-3 rounded-xl bg-surface-muted px-4 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
          >
            {label}
            <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
