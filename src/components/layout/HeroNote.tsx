// coding-standard: maintained
"use client";

import { CircleCheck } from "lucide-react";
import { usePathname } from "next/navigation";
import { Paragraph } from "@/components/ui";
import { siteData } from "@/lib/site";
import { sanitize } from "@/lib/utils";

/** Checked points below the large search on the landing pages that have them in `siteData.heroNotes`. */
export default function HeroNote() {
  const note = sanitize(siteData?.heroNotes)[usePathname() as keyof typeof siteData.heroNotes];
  if (!note) return null;

  return (
    // The negative margin brings the page closer, as the reference site does below this line.
    <ul className="mt-1.5 flex flex-wrap justify-center gap-x-4.5 gap-y-1 sm:-mb-8">
      {sanitize(note?.points, "array").map((point) => (
        <li key={point}>
          <Paragraph className="flex items-start gap-1.5 text-left text-base leading-5.5">
            <CircleCheck aria-hidden="true" className="mt-0.75 size-4 shrink-0 stroke-[1.5]" />
            {point}
          </Paragraph>
        </li>
      ))}
    </ul>
  );
}
