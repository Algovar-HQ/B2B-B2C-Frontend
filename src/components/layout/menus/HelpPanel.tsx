// coding-standard: maintained
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { siteData } from "@/lib/site";

const cardClassName = "flex h-13 items-center justify-between gap-3 rounded-xl bg-surface-muted px-4 text-sm";

/** Help Center: one card per topic. A topic without a page yet is shown without a link. */
export default function HelpPanel() {
  return (
    <ul className="grid grid-cols-3 gap-x-10 gap-y-3">
      {siteData.menus.help.map((topic) => {
        const body = (
          <>
            {topic.label}
            <ArrowRight aria-hidden="true" className="size-5" />
          </>
        );
        return (
          <li key={topic.label}>
            {topic.href ? (
              <Link
                href={topic.href}
                className={`${cardClassName} hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring`}
              >
                {body}
              </Link>
            ) : (
              <div className={cardClassName}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
