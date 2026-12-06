// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import { getCategoryLinks } from "@/services/homepage";

/** All categories: the list on the left, the categories with a picture as round tiles on the right. */
export default async function CategoryPanel() {
  const categories = await getCategoryLinks();

  return (
    <div className="flex">
      <ul className="h-102 w-90 shrink-0 overflow-y-auto border-r border-border pr-4">
        {categories.map(({ label, href, image }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex h-12.5 items-center gap-2 border-l-4 border-transparent pl-3 text-base hover:border-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
            >
              {image && <Image src={image} alt="" width={28} height={28} className="size-7" />}
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="min-w-0 flex-1 pt-3 pl-6">
        <Title level={2} as="p" className="font-medium">{siteData.menus.categories.title}</Title>
        <ul className="mt-6 grid grid-cols-6 gap-x-2.5 gap-y-4">
          {categories.map(({ label, href, image }) =>
            image ? (
              <li key={href}>
                <Link
                  href={href}
                  className="flex flex-col items-center gap-2 text-center text-sm leading-5.5 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <Image src={image} alt="" width={98} height={98} className="size-24.5 rounded-full bg-muted object-contain p-4" />
                  {label}
                </Link>
              </li>
            ) : null,
          )}
        </ul>
      </div>
    </div>
  );
}
