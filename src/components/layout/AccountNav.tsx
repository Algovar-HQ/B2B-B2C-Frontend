// coding-standard: maintained
"use client";

import {
  ChevronRight,
  CircleDollarSign,
  CircleUserRound,
  ClipboardList,
  Heart,
  LayoutDashboard,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import { Tooltip } from "@/components/common";
import { Paragraph } from "@/components/ui";
import { accountSectionOf, accountSections, type AccountSection } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "/account": LayoutDashboard,
  "/account/messages": MessageSquareText,
  "/account/orders": ClipboardList,
  "/account/payments": CircleDollarSign,
  "/account/wishlist": Heart,
  "/account/settings": CircleUserRound,
};

const itemClassName =
  "flex h-10 items-center rounded-xl p-2 hover:bg-surface focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-surface";

function SectionIcon({ href }: { href: string }) {
  const Icon = icons[href];
  return Icon ? <Icon aria-hidden="true" className="size-4 shrink-0" /> : null;
}

/**
 * Every section with its name and icon, grouped under small titles, as on the dashboard of the reference site. `nested`
 * lists the other pages of each section below it, for the menu of small screens.
 */
function SectionList({ current, nested }: { current?: AccountSection; nested: boolean }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Account" className="flex w-58 flex-col px-2 py-3 text-sm">
      {accountSections.map(({ title, sections }) => (
        <Fragment key={title ?? "start"}>
          {title && <Paragraph size="xs" tone="muted" className="p-2.5 leading-4.5 font-medium">{title}</Paragraph>}
          <ul>
            {sections.map((section) => (
              <li key={section.href}>
                <Link
                  href={section.href}
                  aria-current={section === current ? "page" : undefined}
                  className={cn(itemClassName, "gap-2 aria-[current=page]:font-bold")}
                >
                  <SectionIcon href={section.href} />
                  {section.label}
                  {!nested && (section.pages || section.more) && (
                    <ChevronRight aria-hidden="true" className="ml-auto size-4 text-muted-foreground" />
                  )}
                </Link>
                {nested && (
                  <ul className="pl-6">
                    {[...(section.pages ?? []), ...(section.more ?? [])]
                      .filter(({ href }) => href !== section.href)
                      .map(({ label, href }) => (
                        <li key={href}>
                          <Link
                            href={href}
                            aria-current={pathname.startsWith(href) ? "page" : undefined}
                            className={cn(itemClassName, "text-muted-foreground aria-[current=page]:text-foreground")}
                          >
                            {label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </Fragment>
      ))}
    </nav>
  );
}

/**
 * Side menu of the customer area, after the reference site: on the dashboard every section with its name; elsewhere a
 * rail of icons, and the pages of the open section in a column next to it. `expanded` always shows the names with the
 * pages of each section, as in the menu panel of small screens. Wrap in `<Suspense>`: the path can be unknown while
 * prerendering.
 */
export default function AccountNav({ expanded = false }: { expanded?: boolean }) {
  const pathname = usePathname();
  const current = accountSectionOf(pathname);
  if (expanded || pathname === "/account") return <SectionList current={current} nested={expanded} />;

  return (
    <div className="flex">
      <nav aria-label="Account" className="relative flex w-15 shrink-0 flex-col items-center gap-2 py-3">
        {accountSections.map(({ title, sections }, index) => (
          <Fragment key={title ?? "start"}>
            {index > 0 && <span aria-hidden="true" className="h-px w-9 bg-border-strong" />}
            {sections.map((section) => (
              <Tooltip key={section.href} content={section.label}>
                <Link
                  href={section.href}
                  aria-label={section.label}
                  aria-current={section === current ? "page" : undefined}
                  className={cn(itemClassName, "w-9 justify-center")}
                >
                  <SectionIcon href={section.href} />
                </Link>
              </Tooltip>
            ))}
          </Fragment>
        ))}
        {current?.pages && <span aria-hidden="true" className="absolute inset-y-5 right-0 w-px bg-border-strong" />}
      </nav>
      {current?.pages && (
        <nav aria-label={current.label} className="w-49 shrink-0 pt-3 text-sm">
          <Paragraph className="px-5 py-1.5 text-base leading-6 font-bold">{current.label}</Paragraph>
          <ul className="mt-2 px-3">
            {current.pages.map(({ label, href, group }) => (
              <li key={href}>
                {group && <Paragraph size="xs" tone="muted" className="px-2 py-2.5 leading-4.5">{group}</Paragraph>}
                <Link
                  href={href}
                  aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
                  className={cn(itemClassName, "aria-[current=page]:font-semibold")}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
