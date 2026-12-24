// coding-standard: maintained
import { Flame } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Text } from "@/components/ui";
import { searchHref } from "@/lib/searchHref";
import { cn, sanitize } from "@/lib/utils";
import type { WorldwideData, WorldwidePick } from "@/types/worldwide";
import SectionTitle from "./SectionTitle";
import WorldwideSlider from "./WorldwideSlider";

/** Gray cards of one product a category: deals show their price on the picture, best sellers a flame. */
export default function WorldwidePicks({ picks, text }: { picks?: WorldwidePick[]; text?: WorldwideData["picks"] }) {
  return (
    <section aria-labelledby="picks-title" className="mt-10 lg:mt-14">
      <SectionTitle id="picks-title">{text?.title}</SectionTitle>
      <WorldwideSlider label={text?.title ?? "Picks"} className="mt-8">
        {sanitize(picks, "array").map((pick) => (
          <li key={pick?.category} className="shrink-0 snap-start">
            <Link
              href={searchHref({ tab: "worldwide", category: pick?.category })}
              className="flex w-60.5 flex-col rounded-xl bg-muted p-4 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Text className="line-clamp-2 h-12.75 text-xl leading-6.5 font-bold">
                {text?.[pick?.kind]?.title} {pick?.category}
              </Text>
              <Text
                className={cn(
                  "mt-3 flex items-center gap-1 text-base leading-5.25 font-semibold",
                  pick?.kind === "deal" ? "text-sale" : "text-pick-info",
                )}
              >
                {pick?.kind === "trending" && <Flame aria-hidden="true" className="size-4 fill-primary text-primary" />}
                {pick?.note}
              </Text>
              <span className="relative mt-3 block aspect-square overflow-hidden rounded-xl bg-surface">
                <Image src={pick?.product?.image} alt={pick?.product?.imageAlt} fill sizes="210px" className="object-cover" />
                {pick?.kind === "deal" && (
                  <Text className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-surface/90 px-2 text-base leading-5.5 font-bold whitespace-nowrap">
                    {pick?.product?.price}
                  </Text>
                )}
              </span>
            </Link>
          </li>
        ))}
      </WorldwideSlider>
    </section>
  );
}
