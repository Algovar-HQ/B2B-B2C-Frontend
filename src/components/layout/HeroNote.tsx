// coding-standard: maintained
"use client";

import { CircleCheck, TrendingUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { Paragraph } from "@/components/ui";
import { siteData } from "@/lib/site";
import { sanitize } from "@/lib/utils";
import PopularSearches from "./PopularSearches";

/**
 * Line below the large search: the checked points of a page that has them in `siteData.heroNotes`,
 * else the popular searches (from `lg`).
 */
export default function HeroNote() {
  const note = sanitize(siteData?.heroNotes)[usePathname() as keyof typeof siteData.heroNotes];
  if (!note) {
    return (
      <div className="hidden items-center justify-center gap-3 lg:flex">
        <Paragraph tone="muted" className="flex items-center gap-1.5">
          <TrendingUp aria-hidden="true" className="size-4 text-primary" />
          {siteData?.search?.popularTitle}
        </Paragraph>
        <PopularSearches small />
      </div>
    );
  }

  return (
    <ul className="flex flex-wrap justify-center gap-x-4.5 gap-y-1">
      {sanitize(note?.points, "array").map((point) => (
        <li key={point}>
          <Paragraph className="flex items-start gap-1.5 text-left leading-5.5">
            <CircleCheck aria-hidden="true" className="mt-0.75 size-4 shrink-0 stroke-[1.5] text-primary" />
            {point}
          </Paragraph>
        </li>
      ))}
    </ul>
  );
}
