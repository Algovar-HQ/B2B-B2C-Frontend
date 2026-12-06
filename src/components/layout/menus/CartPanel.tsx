// coding-standard: maintained
import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button, Text, Title } from "@/components/ui";
import { formatQuantity } from "@/lib/formatQuantity";
import { siteData } from "@/lib/site";
import { getCart } from "@/services/cart";

/** Items shown in the panel; the cart page has the rest. */
const SHOWN = 3;

/** Below the cart icon: the first items of the cart, or that it is empty, and the link to the cart. */
export default async function CartPanel() {
  const { title, empty, link } = siteData.menus.cart;
  const { items } = await getCart();

  return (
    <div className="flex flex-col">
      <Title level={4} as="p" className="pb-2.5 leading-4.5 font-bold">{title}</Title>
      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 pb-5">
          <ShoppingCart aria-hidden="true" className="size-16 text-subtle" />
          <Title level={4} as="p" className="leading-4.5">{empty}</Title>
        </div>
      ) : (
        <ul className="flex flex-col gap-3 pb-5">
          {items.slice(0, SHOWN).map(({ key, product, quantity }) => (
            <li key={key} className="flex items-center gap-3">
              {product.images[0] && (
                <Image
                  src={product.images[0].src}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 shrink-0 rounded-control bg-media object-contain"
                />
              )}
              <span className="flex min-w-0 flex-col">
                <Text className="line-clamp-2">{product.title}</Text>
                <Text size="xs" tone="muted">{formatQuantity(quantity, product.unit)}</Text>
              </span>
            </li>
          ))}
          {items.length > SHOWN && (
            <li>
              <Text size="xs" tone="muted">+ {items.length - SHOWN} more</Text>
            </li>
          )}
        </ul>
      )}
      <Button asChild variant="outline" size="md" className="w-full rounded-full border-foreground">
        <Link href="/cart">{link}</Link>
      </Button>
    </div>
  );
}
