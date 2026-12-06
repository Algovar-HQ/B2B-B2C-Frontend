// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import { siteData } from "@/lib/site";

/** Dropshipping: what the marketplace offers today, without figures, and pictures on the right. */
export default function DropshippingPanel() {
  const { title, highlight, subtitle, cards, primary, secondary, note, images } = siteData.menus.dropshipping;

  return (
    <div className="flex h-75 gap-8">
      <div className="flex w-172 shrink-0 flex-col gap-8">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            {/* `text-tab` sits on its own span: `cn` would drop it next to a text color. */}
            <Title level={1} as="p" className="leading-9.5 font-bold">
              <span className="text-tab">
                {title} <span className="text-menu-deal-highlight">{highlight}</span>
              </span>
            </Title>
            <Paragraph tone="muted" strong>{subtitle}</Paragraph>
          </div>
          <ul className="grid grid-cols-3 gap-3">
            {cards.map(({ value, label }) => (
              <li
                key={value}
                className="flex h-25 flex-col justify-center gap-1 rounded-popup border border-menu-deal-border bg-menu-deal px-5"
              >
                <Text className="text-tab leading-9.5 font-bold">
                  <span className="text-menu-deal-accent">{value}</span>
                </Text>
                <Text size="sm" strong>{label}</Text>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center gap-2.5">
          <Button asChild variant="cta" size="md" className="min-h-10 bg-menu-deal-accent px-4 hover:bg-menu-deal-highlight">
            <Link href={primary.href}>{primary.label}</Link>
          </Button>
          <Button asChild variant="outline" size="md" className="min-h-10 rounded-full border-foreground px-4">
            <Link href={secondary.href}>{secondary.label}</Link>
          </Button>
          <Paragraph size="xs" className="ml-2">{note}</Paragraph>
        </div>
      </div>
      <div className="grid min-w-0 flex-1 grid-cols-2 gap-3 rounded-menu-media bg-(image:--surface-landing) p-5">
        {images.map((image) => (
          <div key={image} className="relative">
            <Image src={image} alt="" fill sizes="240px" className="object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}
