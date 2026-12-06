// coding-standard: maintained
import {
  siAmericanexpress,
  siApplepay,
  siDinersclub,
  siDiscover,
  siFacebook,
  siGooglepay,
  siInstagram,
  siJcb,
  siMastercard,
  siPaypal,
  siTiktok,
  siVisa,
  siX,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";
import { Paragraph, Title } from "@/components/ui";
import { env } from "@/lib/env";
import { siteData } from "@/lib/site";
import BrandIcon from "./BrandIcon";
import FooterLink from "./FooterLink";

const { columns, social, paymentMethods, areas, legal } = siteData.footer;

/** Logos by the name used in the footer content. A name without one is shown as text. */
const brandIcons: Record<string, SimpleIcon | undefined> = {
  Visa: siVisa,
  Mastercard: siMastercard,
  "American Express": siAmericanexpress,
  "Apple Pay": siApplepay,
  PayPal: siPaypal,
  "Google Pay": siGooglepay,
  Discover: siDiscover,
  "Diners Club": siDinersclub,
  JCB: siJcb,
  Facebook: siFacebook,
  X: siX,
  Instagram: siInstagram,
  YouTube: siYoutube,
  TikTok: siTiktok,
};

/** Footer of the marketplace layout: link columns, payment methods and the legal bar. */
export default function SiteFooter() {
  return (
    <footer className="mt-auto px-6 print:hidden">
      <div className="mx-auto flex max-w-page flex-col gap-10 border-t border-border pt-10">
        <div className="flex flex-col gap-10 lg:px-10">
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
            {columns.map(({ title, links }, index) => (
              <div key={title} className="flex flex-col gap-5">
                <nav aria-label={title} className="flex flex-col gap-5">
                  <Title level={4} as="h2">{title}</Title>
                  <ul className="flex flex-col gap-5 text-sm leading-4.5">
                    {links.map((link) => (
                      <li key={link.label}>
                        <FooterLink {...link} />
                      </li>
                    ))}
                  </ul>
                </nav>
                {index === columns.length - 1 && (
                  <nav aria-label={social.title} className="flex flex-col gap-3">
                    <Title level={4} as="h2">{social.title}</Title>
                    <ul className="flex flex-wrap items-center gap-4">
                      {social.links.map((link) => {
                        const icon = brandIcons[link.label];
                        return (
                          <li key={link.label} className="flex">
                            <FooterLink {...link}>
                              {icon && <BrandIcon icon={icon} className="size-6" />}
                            </FooterLink>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
            {paymentMethods.map((method) => {
              const icon = brandIcons[method];
              return (
                <span
                  key={method}
                  className="inline-flex h-7 min-w-11 items-center justify-center rounded-control border border-border bg-media px-1.5 text-xs font-semibold text-media-foreground"
                >
                  {icon ? <BrandIcon icon={icon} colored className="size-6" /> : method}
                </span>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 bg-surface-muted px-7.5 py-5 text-center text-sm leading-4.5 text-muted-foreground">
          <ul aria-label="Marketplace areas" className="flex flex-wrap justify-center gap-1.5">
            {areas.map((link) => (
              <li key={link.label} className="before:pr-1.5 before:content-['|'] first:before:hidden">
                <FooterLink {...link} />
              </li>
            ))}
          </ul>
          <ul aria-label="Legal" className="flex flex-wrap justify-center gap-1.5">
            {legal.map((link) => (
              <li key={link.label} className="before:pr-1.5 before:content-['·'] first:before:hidden">
                <FooterLink {...link} />
              </li>
            ))}
          </ul>
          <Paragraph tone="muted">&copy; {env.NEXT_PUBLIC_APP_NAME}. All rights reserved.</Paragraph>
        </div>
      </div>
    </footer>
  );
}
