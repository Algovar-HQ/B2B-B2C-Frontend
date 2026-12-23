// coding-standard: maintained
import { Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import BrandIcon from "./BrandIcon";
import { brandIcons } from "./brandIcons";
import FooterBar from "./FooterBar";
import FooterLink from "./FooterLink";

const { columns, social, paymentMethods } = siteData.footer;

/** Footer of the marketplace layout: link columns, payment methods and the legal bar. */
export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border print:hidden">
      <div className="mx-auto max-w-page px-6 pt-10 lg:px-10">
        <div className="flex flex-col gap-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-5">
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
                              {icon && (
                                <BrandIcon
                                  icon={icon}
                                  className="size-6 cursor-pointer transition duration-fast ease-standard hover:scale-110 hover:text-primary"
                                />
                              )}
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
                  className="inline-flex h-7 min-w-11 items-center justify-center rounded-control border border-border bg-media px-2 py-1 text-xs font-semibold text-media-foreground"
                >
                  {icon ? <BrandIcon icon={icon} colored className="size-4.5" /> : method}
                </span>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-10">
        <FooterBar />
      </div>
    </footer>
  );
}
