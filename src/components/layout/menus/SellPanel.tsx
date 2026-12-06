// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Paragraph, Title } from "@/components/ui";
import { siteData } from "@/lib/site";

/** Sell with us: the offer and its button on the left, three features with pictures on the right. */
export default function SellPanel() {
  const { title, lead, highlight, rest, cta, features } = siteData.menus.sell;

  return (
    <div className="flex h-75 overflow-hidden rounded-popup bg-(image:--surface-menu-sell)">
      <section className="flex w-67.5 shrink-0 flex-col justify-between p-5">
        <div className="flex flex-col gap-3">
          <Title level={1} as="p" className="leading-8 font-bold text-menu-sell-foreground">{title}</Title>
          <Title level={2} as="p" className="leading-6.5 font-normal">
            {lead} <span className="text-menu-sell-accent">{highlight}</span> {rest}
          </Title>
        </div>
        <Link
          href={cta.href}
          className="inline-flex min-h-10 items-center self-start rounded-full bg-menu-sell-action px-6 text-sm font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
        >
          {cta.label}
        </Link>
      </section>
      <ul className="grid min-w-0 flex-1 grid-cols-3">
        {features.map((feature) => (
          <li key={feature.title} className="flex flex-col gap-1 px-5 pb-4.5">
            <div className="relative flex-1">
              <Image src={feature.image} alt="" fill sizes="300px" className="object-contain p-4" />
            </div>
            <Title level={4} as="p" className="leading-5.5 font-bold">{feature.title}</Title>
            <Paragraph size="xs" className="leading-4">{feature.text}</Paragraph>
          </li>
        ))}
      </ul>
    </div>
  );
}
