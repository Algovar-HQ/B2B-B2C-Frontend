// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { siApple, siGoogleplay, type SimpleIcon } from "simple-icons";
import QrCode from "@/components/common/QrCode";
import { Paragraph, Title } from "@/components/ui";
import { env } from "@/lib/env";
import { siteData } from "@/lib/site";
import BrandIcon from "../BrandIcon";

const stores: { icon: SimpleIcon; small: string; name: string }[] = [
  { icon: siGoogleplay, small: "Get it on", name: "Google Play" },
  { icon: siApple, small: "Download on the", name: "App Store" },
];

/** About the marketplace: three picture cards, and the app with a QR code of the site on the right. */
export default function AboutPanel() {
  const { cards, app } = siteData.menus.about;

  return (
    <div className="flex gap-5">
      <ul className="grid flex-1 grid-cols-3 gap-3">
        {cards.map(({ image, title, text, href }) => (
          <li key={title}>
            <Link href={href} className="group flex flex-col focus-visible:outline-2 focus-visible:outline-ring">
              <span className="relative h-22 overflow-hidden rounded-xl bg-muted">
                <Image src={image} alt="" fill sizes="250px" className="object-contain p-2 transition-transform duration-base group-hover:scale-105" />
              </span>
              <Title level={5} as="p" className="mt-2.5 leading-5 font-bold group-hover:underline">{title}</Title>
              <Paragraph size="xs" tone="muted" className="mt-1.5 leading-4.5">{text}</Paragraph>
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex w-102 shrink-0 flex-col border-l border-border pl-8">
        <Title level={4} as="p" className="leading-5.5 font-bold">Get the {env.NEXT_PUBLIC_APP_NAME} app</Title>
        <Paragraph size="xs" tone="muted" className="mt-1.5 leading-4.5">{app.text}</Paragraph>
        <div className="mt-4 flex gap-3">
          <QrCode label={app.qr} className="size-22" />
          {/* Sample badges: the apps do not exist yet, so they lead nowhere. */}
          <ul className="flex flex-col gap-2">
            {stores.map(({ icon, small, name }) => (
              <li
                key={name}
                className="flex h-8.5 min-w-26 items-center gap-1.5 rounded-control bg-surface-inverse px-2 whitespace-nowrap text-background"
              >
                <BrandIcon icon={icon} className="size-5 shrink-0" />
                <span className="flex flex-col leading-none">
                  <span className="text-badge uppercase">{small}</span>
                  <span className="text-xs font-semibold">{name}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
