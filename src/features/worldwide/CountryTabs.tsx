// coding-standard: maintained
import { Globe } from "lucide-react";
import Link from "next/link";
import { ScrollRow } from "@/components/common";
import CountryFlag from "@/components/common/CountryFlag";
import { Text } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import { cn, sanitize } from "@/lib/utils";
import type { WorldwideData } from "@/types/worldwide";

type CountryTabsProps = { countries?: string[]; selected?: string; text?: WorldwideData["countries"] };

/** Round flags with the country names below; the open one is bold with a dark line. Each one keeps the page where it is. */
export default function CountryTabs({ countries, selected = "", text }: CountryTabsProps) {
  return (
    <ScrollRow
      label={text?.label ?? ""}
      moreLabel={text?.more ?? ""}
      className="mt-7"
      arrowClassName="size-10 border-0 bg-surface shadow-float [&_svg]:size-5"
    >
      {["", ...sanitize(countries, "array")].map((country) => {
        const active = country === selected;
        return (
          <Link
            key={country}
            href={country ? `/worldwide?country=${country}` : "/worldwide"}
            scroll={false}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex w-24 shrink-0 flex-col items-center gap-1.5 border-b-2 px-2 py-3 focus-visible:outline-2 focus-visible:outline-ring",
              active ? "border-foreground" : "border-transparent",
            )}
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-muted">
              {country ? (
                <CountryFlag code={country} preserveAspectRatio="xMidYMid slice" className="size-8 rounded-full" />
              ) : (
                <Globe aria-hidden="true" className="size-8 stroke-1" />
              )}
            </span>
            <Text className={cn("flex min-h-9 items-center text-center text-sm leading-4.5", active ? "font-bold" : "text-subtle")}>
              {country ? countryName(country) : text?.all}
            </Text>
          </Link>
        );
      })}
    </ScrollRow>
  );
}
