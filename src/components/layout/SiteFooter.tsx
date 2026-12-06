// coding-standard: maintained
import { Badge, Paragraph, Title } from "@/components/ui";
import { env } from "@/lib/env";
import { siteData } from "@/lib/site";
import FooterLink from "./FooterLink";

const { columns, social, paymentMethods, areas, legal } = siteData.footer;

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
                    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm leading-4.5">
                      {social.links.map((link) => (
                        <li key={link.label}>
                          <FooterLink {...link} />
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
            <Badge variant="outline" className="mr-3">Sample data</Badge>
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="inline-flex h-7 items-center rounded-control border border-border px-2 text-xs font-semibold"
              >
                {method}
              </span>
            ))}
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
          <Paragraph tone="muted">© {env.NEXT_PUBLIC_APP_NAME}. All rights reserved.</Paragraph>
        </div>
      </div>
    </footer>
  );
}
