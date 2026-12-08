// coding-standard: maintained
import { PackageOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AccountCard } from "@/components/layout";
import { Paragraph, Text } from "@/components/ui";
import { sanitize } from "@/lib/utils";
import type { Product } from "@/types/product";

type DashboardSavedProps = {
  title: string;
  href: string;
  products?: Product[];
  /** Line of the empty box, such as "No favorites yet". */
  empty: string;
};

const exploreClassName =
  "text-xs text-muted-foreground underline hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring";

/** Card of the dashboard's right column: the newest product with its price and minimum order, then a box to find more. */
export default function DashboardSaved({ title, href, products, empty }: DashboardSavedProps) {
  const shown = sanitize(products, "array").slice(0, 1);

  return (
    <AccountCard title={title} href={shown.length > 0 ? href : undefined} className="px-5">
      <ul className="mt-5 grid grid-cols-2 gap-3 text-center text-xs">
        {shown.map((product) => (
          <li key={product?.slug}>
            <Link
              href={`/products/${product?.slug}`}
              className="group flex flex-col items-center focus-visible:outline-2 focus-visible:outline-ring"
            >
              <Image
                src={product?.image ?? ""}
                alt={product?.imageAlt ?? ""}
                width={128}
                height={128}
                className="aspect-square w-full rounded-xl bg-media object-cover"
              />
              <Text strong className="mt-2 w-full truncate text-sm group-hover:underline">{product?.price}</Text>
              <Text tone="muted">{product?.moq}</Text>
            </Link>
          </li>
        ))}
        <li className={shown.length > 0 ? undefined : "col-span-2"}>
          <div className="flex h-full min-h-37 flex-col items-center justify-center gap-2 rounded-xl bg-surface-muted p-4">
            <PackageOpen aria-hidden="true" className="size-10 text-primary-text" />
            {shown.length === 0 && <Paragraph strong>{empty}</Paragraph>}
            <Link href="/search" className={exploreClassName}>Explore</Link>
          </div>
        </li>
      </ul>
    </AccountCard>
  );
}
