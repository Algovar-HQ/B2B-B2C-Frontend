// coding-standard: maintained
import { ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import BrandIcon from "@/components/layout/BrandIcon";
import { brandIcons } from "@/components/layout/brandIcons";
import { OrderProtection } from "@/components/product";
import { Button, Paragraph, Text, Title } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import { siteData } from "@/lib/site";
import { sanitize } from "@/lib/utils";
import type { getCart } from "@/services/cart";
import type { CartText } from "@/types/cart";

type CartSummaryProps = {
  cart?: Partial<Awaited<ReturnType<typeof getCart>>>;
  text?: CartText["summary"];
};

function SummaryRow({ label, value, className }: { label?: string; value: string; className?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5 text-base leading-5.5">
      <Text>{label}</Text>
      <Text strong className={className}>{value}</Text>
    </div>
  );
}

/** Order summary on the right of the cart page, staying in view: the selected lines, their totals, checkout and order protection. */
export default function CartSummary({ cart, text }: CartSummaryProps) {
  const selectedItems = sanitize(cart?.selectedItems, "array");
  const currency = cart?.currency;
  const money = (amount = 0) => (currency ? formatMoney(amount, currency) : "");
  const savings = cart?.savings ?? 0;
  const outOfStock = selectedItems.some((item) => !item?.product?.inStock);
  const canCheckOut = selectedItems.length > 0 && !outOfStock;

  return (
    <aside
      aria-label={text?.title}
      className="w-full shrink-0 rounded-xl bg-surface px-8 py-9 shadow-cart-summary lg:sticky lg:top-7 lg:max-h-[calc(100dvh-3.5rem)] lg:w-96 lg:overflow-y-auto"
    >
      <Title level={3} as="h2" className="leading-6 font-bold">
        {text?.title} ({selectedItems.length} {text?.items})
      </Title>
      {selectedItems.length > 0 && (
        <ul className="mt-4.5 flex gap-2 overflow-x-auto py-2 scrollbar-none">
          {selectedItems.map((item) => (
            <li key={item?.key} className="shrink-0">
              {item?.image && (
                <Image
                  src={item.image.src}
                  alt={item.product.title}
                  width={60}
                  height={60}
                  className="size-15 rounded-control bg-media object-cover"
                />
              )}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-2">
        <SummaryRow label={text?.itemSubtotal} value={money(cart?.originalSubtotal)} />
        {savings > 0 && (
          <SummaryRow label={text?.itemDiscount} value={`- ${money(savings)}`} className="text-saving" />
        )}
        <div className="flex items-center justify-between gap-3 py-1.5 text-base leading-5.5">
          <Text>{text?.shipping}</Text>
          <Text tone="muted">{text?.shippingMissing}</Text>
        </div>
      </div>
      <div className="mt-3.5 border-t border-border pt-3.5">
        <div className="flex items-center justify-between gap-3 py-1.5 leading-5.5">
          <Text strong className="text-base leading-5.5">{text?.subtotal}</Text>
          <Text className="text-lg leading-5.5 font-bold">{money(cart?.subtotal)}</Text>
        </div>
        {savings > 0 && (
          <Text strong className="mt-1 block text-right text-base leading-5.5 text-saving">
            {money(savings)} {text?.saved}
          </Text>
        )}
      </div>
      {canCheckOut ? (
        <Button asChild variant="deep" size="lg" className="mt-4.5 h-12 w-full text-lg leading-4.5 font-bold">
          <Link href="/checkout">
            <ShieldCheck aria-hidden="true" className="size-6" />
            {text?.checkout}
          </Link>
        </Button>
      ) : (
        <>
          <Button variant="deep" size="lg" disabled className="mt-4.5 h-12 w-full text-lg leading-4.5 font-bold">
            <ShieldCheck aria-hidden="true" className="size-6" />
            {text?.checkout}
          </Button>
          <Paragraph size="xs" tone="accent" className="mt-2">
            {outOfStock ? text?.outOfStock : text?.noneSelected}
          </Paragraph>
        </>
      )}
      <div className="pt-6">
        <OrderProtection
          large
          paymentLogos={
            <span className="ml-1 flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
              {sanitize(siteData.footer?.paymentMethods, "array").map((method) => {
                const icon = brandIcons[method];
                return icon && <BrandIcon key={method} icon={icon} colored className="size-4 shrink-0" />;
              })}
            </span>
          }
        />
        <Paragraph tone="subtle" className="mt-3 leading-4.5">{text?.protectionNote}</Paragraph>
      </div>
    </aside>
  );
}
