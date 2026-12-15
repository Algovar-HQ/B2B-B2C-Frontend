// coding-standard: maintained
import Image from "next/image";
import Link from "next/link";
import { VerifiedMark } from "@/components/supplier";
import { Text } from "@/components/ui";
import { sanitize } from "@/lib/utils";
import type { Supplier } from "@/types/supplier";
import SectionTitle from "./SectionTitle";

const PRODUCTS_SHOWN = 2;

/** Checked suppliers of the chosen country with two of their products; each card opens the supplier in a new tab. */
export default function VerifiedSuppliers({ suppliers, title }: { suppliers?: Supplier[]; title?: string }) {
  return (
    <section aria-labelledby="verified-title" className="mt-10 pb-1 lg:mt-14">
      <SectionTitle id="verified-title">{title}</SectionTitle>
      <ul className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {sanitize(suppliers, "array").map((supplier) => (
          <li key={supplier?.slug}>
            <Link
              href={`/suppliers/${supplier?.slug}`}
              target="_blank"
              className="block rounded-menu-media bg-surface-muted p-5 focus-visible:outline-2 focus-visible:outline-ring"
            >
              <VerifiedMark />
              <Text className="mt-2 block truncate text-xl leading-6.5 font-semibold">{supplier?.name}</Text>
              <span className="mt-5 grid grid-cols-2 gap-5">
                {sanitize(supplier?.products, "array").slice(0, PRODUCTS_SHOWN).map((product) => (
                  <Image
                    key={product?.slug}
                    src={product?.image}
                    alt={product?.imageAlt}
                    width={159}
                    height={159}
                    className="aspect-square w-full rounded-menu-media bg-surface object-cover"
                  />
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
