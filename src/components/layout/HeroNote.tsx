// coding-standard: maintained
"use client";

import { CircleCheck } from "lucide-react";
import { usePathname } from "next/navigation";
import { Paragraph, Title } from "@/components/ui";
import { siteData } from "@/lib/site";

/** Line below the large search on the landing pages that have one in `siteData.heroNotes`, with its points. */
export default function HeroNote() {
  const note = siteData.heroNotes[usePathname() as keyof typeof siteData.heroNotes];
  if (!note) return null;

  return (
    // The negative margin brings the page closer, as the reference site does below this line.
    <div className="mt-1.5 text-center sm:-mb-8">
      <Title level={2} as="p" className="text-2xl leading-8 font-bold">{note.title}</Title>
      <ul className="mt-0.5 flex flex-wrap justify-center gap-x-4.5 gap-y-1">
        {note.points.map((point) => (
          <li key={point}>
            <Paragraph className="flex items-center gap-1.5 text-base leading-5.5">
              <CircleCheck aria-hidden="true" className="size-4 stroke-[1.5]" />
              {point}
            </Paragraph>
          </li>
        ))}
      </ul>
    </div>
  );
}
