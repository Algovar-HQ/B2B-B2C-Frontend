// coding-standard: maintained
import { Paragraph } from "@/components/ui";
import { env } from "@/lib/env";
import { siteData } from "@/lib/site";
import FooterLink from "./FooterLink";

const { areas, legal } = siteData.footer;

/** Gray bar at the bottom of every page: the marketplace areas, the legal links and the copyright. */
export default function FooterBar() {
  return (
    <div className="bg-surface-muted">
      <div className="mx-auto flex max-w-page flex-col items-center gap-3 px-7.5 py-5 text-center text-sm leading-4.5 text-muted-foreground">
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
  );
}
