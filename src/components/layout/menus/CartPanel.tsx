// coding-standard: maintained
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SaleTag } from "@/components/common";
import { Button, Text, Title } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import { siteData } from "@/lib/site";
import { sanitize } from "@/lib/utils";
import { getCart } from "@/services/cart";

/**
 * Below the cart icon, as on the reference site: the lines by supplier and product in a list that scrolls, then a footer
 * with the subtotal of the selected lines, the savings and the link to the cart.
 */
export default async function CartPanel() {
  const text = siteData.menus.cart;
  const { groups, currency, subtotal, savings } = await getCart();
  const money = (amount: number) => (currency ? formatMoney(amount, currency) : "");

  return (
    // The window leaves room for the header above and a margin below.
    <div className="flex max-h-[calc(100dvh-13.75rem)] flex-col">
      <Title level={4} as="p" className="px-5 pt-5 pb-2.5 leading-4.5 font-bold">{text?.title}</Title>
      {groups.length === 0 ? (
        <div className="flex flex-col items-center gap-3 px-5 pt-2.5 pb-5">
          <ShoppingCart aria-hidden="true" className="size-16 text-subtle" />
          <Title level={4} as="p" className="leading-4.5">{text?.empty}</Title>
          <Button asChild variant="deep" size="md" className="mt-2 w-full">
            <Link href="/cart">{text?.link}</Link>
          </Button>
        </div>
      ) : (
        <>
          <ul className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
            {sanitize(groups, "array").map((group) => (
              <li key={group?.supplier?.slug ?? "none"} className="mt-4 flex flex-col">
                {group?.supplier && (
                  <Link
                    href={`/suppliers/${group.supplier.slug}`}
                    className="truncate text-sm leading-4.5 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {group.supplier.name}
                  </Link>
                )}
                {sanitize(group?.products, "array").map(({ product, items }) => (
                  <div key={product?.slug} className="mt-3">
                    <Link
                      href={`/products/${product?.slug}`}
                      className="line-clamp-2 text-xs leading-4.5 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      {product?.discountLabel && <SaleTag className="h-3.75 text-fine leading-none" />}
                      {product?.title}
                    </Link>
                    {sanitize(items, "array").map((item) => (
                      <div key={item?.key} className="mt-2 flex overflow-hidden rounded-xl">
                        {item?.image && (
                          <Image
                            src={item.image.src}
                            alt=""
                            width={76}
                            height={76}
                            className="size-19 shrink-0 bg-media object-cover"
                          />
                        )}
                        <div className="flex min-w-0 flex-1 flex-col justify-between bg-surface-muted px-3 py-2">
                          <Text tone="muted" className="truncate leading-4.5">
                            {sanitize(item?.options, "array").join(", ")}
                          </Text>
                          <span className="flex items-baseline gap-1 text-base leading-4.5 whitespace-nowrap">
                            <Text strong>{money(item?.unitPrice)}</Text>
                            {item?.originalUnitPrice && (
                              <Text tone="muted" className="truncate line-through">{money(item.originalUnitPrice)}</Text>
                            )}
                            <Text size="xs" className="ml-auto">x</Text>
                            {item?.quantity}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </li>
            ))}
          </ul>
          <div className="rounded-b-popup p-5 shadow-panel-footer">
            <div className="flex items-center justify-between gap-3 text-base leading-4.5">
              <Text strong>{text?.subtotal}</Text>
              <Text className="font-bold">{money(subtotal)}</Text>
            </div>
            {savings > 0 && (
              <Text strong className="mt-0.5 block text-right text-base leading-4.5 text-sale">
                {text?.savings} {money(savings)}
              </Text>
            )}
            <Button asChild variant="deep" size="md" className="mt-3 w-full">
              <Link href="/cart">{text?.link}</Link>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
