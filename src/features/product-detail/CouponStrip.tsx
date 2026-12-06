// coding-standard: maintained
import { ChevronRight, TicketPercent } from "lucide-react";
import { Modal } from "@/components/common";
import { Badge, Button, Paragraph, Text, Title } from "@/components/ui";
import { formatMoney } from "@/lib/formatMoney";
import type { ProductDetail } from "@/types/product";

/** Coupon line below the prices; it opens the store coupons. Sample coupon: checkout does not take coupons yet. */
export default function CouponStrip({ coupon, currency }: Pick<ProductDetail, "coupon" | "currency">) {
  const amount = formatMoney(coupon?.amount, currency);
  const minimum = formatMoney(coupon?.minimumOrder, currency);

  return (
    <Modal
      title="Promotions and coupons"
      className="max-w-182"
      trigger={
        <Button
          variant="ghost"
          className="h-8 min-h-0 w-full justify-start gap-2 rounded-control bg-offer px-3 py-1.5 text-sm font-normal text-offer-foreground hover:bg-offer hover:text-offer-foreground"
        >
          <TicketPercent aria-hidden="true" className="size-4" />
          <span className="flex-1 text-left">
            {amount} off {minimum}
          </span>
          <ChevronRight aria-hidden="true" className="size-4" />
        </Button>
      }
    >
      <Title level={4} as="h3" className="flex items-center gap-2">
        Store coupons <Badge variant="outline">Sample data</Badge>
      </Title>
      <div className="mt-3 overflow-hidden rounded-xl bg-offer sm:max-w-84">
        <Text className="block bg-sale/10 px-3 py-1 text-xs leading-4 text-sale">Store</Text>
        <div className="px-3 py-3">
          <Paragraph className="text-xl font-bold text-sale">
            {amount} <Text className="text-sm">off</Text>
          </Paragraph>
          <Paragraph size="xs" className="mt-1 text-sale">Min. spend: {minimum} (excl. shipping)</Paragraph>
          <Paragraph size="xs" className="text-sale">
            Code <Text strong className="font-mono">{coupon?.code}</Text>
          </Paragraph>
        </div>
        <Paragraph size="xs" tone="muted" className="border-t border-surface px-3 py-2">
          Valid for products of this store only. Checkout does not take coupons yet.
        </Paragraph>
      </div>
    </Modal>
  );
}
