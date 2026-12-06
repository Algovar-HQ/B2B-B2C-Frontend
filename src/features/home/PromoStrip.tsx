// coding-standard: maintained
import { ChevronRight, ClipboardList } from "lucide-react";
import Link from "next/link";
import { Text } from "@/components/ui";
import type { Promotion } from "@/types/homepage";

/** Wide offer strip between the cards and the product feed; the whole strip is the link. */
export default function PromoStrip({ promotion }: { promotion: Promotion }) {
  return (
    <Link
      href={promotion.href}
      className="group mt-8 flex min-h-16 items-center gap-3 rounded-xl bg-(image:--surface-home-promo) px-5 py-3 text-media-foreground focus-visible:outline-2 focus-visible:outline-ring sm:px-8"
    >
      <ClipboardList aria-hidden="true" className="size-10 shrink-0 stroke-[1.5] text-cta" />
      <Text className="flex-1 text-sm leading-4.5 font-black">
        <span className="text-cta">{promotion.eyebrow}</span> {promotion.title}
      </Text>
      <Text className="hidden items-center gap-1 text-base leading-5.5 text-home-promo-foreground group-hover:underline sm:flex">
        {promotion.ctaLabel}
        <ChevronRight aria-hidden="true" className="size-6" />
      </Text>
    </Link>
  );
}
