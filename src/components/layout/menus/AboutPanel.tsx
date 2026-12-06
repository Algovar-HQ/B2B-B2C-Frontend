// coding-standard: maintained
import { Building2, ShieldCheck, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { Paragraph, TextLink, Title } from "@/components/ui";
import { siteData } from "@/lib/site";

const icons = { compare: SlidersHorizontal, protection: ShieldCheck, business: Building2 };

/** About the marketplace: three cards and a quote request on the right. */
export default function AboutPanel() {
  const { cards, aside } = siteData.menus.about;

  return (
    <div className="flex gap-5">
      <ul className="grid flex-1 grid-cols-3 gap-3">
        {cards.map(({ icon, title, text, href }) => {
          const Icon = icons[icon as keyof typeof icons];
          const body = (
            <>
              <span className="flex h-22 items-center justify-center rounded-xl bg-muted">
                <Icon aria-hidden="true" className="size-10 text-primary" />
              </span>
              <Title level={5} as="p" className="mt-2.5 leading-5 font-bold">{title}</Title>
              <Paragraph size="xs" tone="muted" className="mt-1.5 leading-4.5">{text}</Paragraph>
            </>
          );
          return (
            <li key={title}>
              {href ? (
                <Link href={href} className="flex flex-col hover:underline focus-visible:outline-2 focus-visible:outline-ring">
                  {body}
                </Link>
              ) : (
                <div className="flex flex-col">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <div className="flex w-102 shrink-0 flex-col gap-1.5 pl-8">
        <Title level={4} as="p" className="leading-5.5 font-bold">{aside.title}</Title>
        <Paragraph size="xs" tone="muted" className="leading-4.5">{aside.text}</Paragraph>
        <TextLink href={aside.link.href} size="sm" className="mt-2">{aside.link.label}</TextLink>
      </div>
    </div>
  );
}
