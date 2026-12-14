// coding-standard: maintained
import { ArrowRight, ExternalLink, Globe, Receipt, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { Modal } from "@/components/common";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import { sanitize } from "@/lib/utils";
import type { WorldwideData } from "@/types/worldwide";

const icons = { reach: Globe, duties: Receipt, delivery: Truck };

/**
 * Gray strip below the large search with its three points. A click anywhere on it opens the guide: a picture, each
 * point explained and two help links. `SearchTools` hides the file search while this strip (`#worldwide-guide`) is on the page.
 */
export default function WorldwideGuide({ guide }: { guide?: WorldwideData["guide"] }) {
  const points = sanitize(guide?.points, "array");

  return (
    <section id="worldwide-guide" className="relative -mt-6 flex min-h-20 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 bleed-muted">
      <Title level={2} className="flex items-center gap-3 leading-6.5 font-bold">
        {guide?.title}
        <Modal
          title={guide?.open ?? ""}
          className="max-w-250 rounded-popup **:data-[slot=dialog-title]:text-xl **:data-[slot=dialog-title]:leading-6.5 **:data-[slot=dialog-title]:font-bold **:data-[slot=dialog-footer]:mt-8 **:data-[slot=dialog-footer]:gap-4"
          closeClassName="top-6 right-6 size-6 min-h-0 [&_svg]:size-6"
          trigger={
            // Its area covers the whole strip, as the strip opens the guide on the reference site.
            <Button
              variant="outline"
              aria-label={guide?.open}
              className="h-8 min-h-0 w-11 rounded-full border-foreground p-0 after:absolute after:inset-0"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </Button>
          }
          footer={sanitize(guide?.links, "array").map((link) => (
            <Button key={link?.href} asChild variant="outline" className="h-12 w-full gap-2 rounded-full border-foreground pr-4 pl-5 text-base font-normal sm:w-auto">
              <Link href={link?.href} target="_blank">
                {link?.label}
                <ExternalLink aria-hidden="true" className="size-6" />
              </Link>
            </Button>
          ))}
        >
          <div className="flex gap-18 pt-2 sm:px-6">
            <Image src="/worldwide/guide.svg" alt="" width={229} height={229} className="hidden shrink-0 self-center sm:block" />
            <ul className="flex-1 divide-y divide-border">
              {points.map((point) => {
                const Icon = icons[point?.icon as keyof typeof icons];
                return (
                  <li key={point?.label} className="pt-2 pb-5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-4">
                      <Title level={3} className="text-xl leading-6.5 font-bold">{point?.label}</Title>
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary">
                        {Icon && <Icon aria-hidden="true" className="size-6" />}
                      </span>
                    </div>
                    {sanitize(point?.text, "array").map((line) => (
                      <Paragraph key={line} className="mt-2 leading-4.5 text-foreground/70">{line}</Paragraph>
                    ))}
                  </li>
                );
              })}
            </ul>
          </div>
        </Modal>
      </Title>
      {/* One point a line on a phone, side by side from `sm`, with the lines between them from `lg`. */}
      <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6 lg:flex-nowrap lg:items-center lg:gap-0">
        {points.map((point, index) => {
          const Icon = icons[point?.icon as keyof typeof icons];
          return (
            <Fragment key={point?.label}>
              {index > 0 && <li aria-hidden="true" className="mx-5 hidden h-4 w-px bg-foreground/50 lg:block" />}
              <li className="flex items-center gap-2">
                {Icon && <Icon aria-hidden="true" className="size-7 stroke-[1.5]" />}
                <Text className="text-base leading-5.5 font-semibold">{point?.label}</Text>
              </li>
            </Fragment>
          );
        })}
      </ul>
    </section>
  );
}
