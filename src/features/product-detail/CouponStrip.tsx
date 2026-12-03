// coding-standard: maintained
import { ChevronRight, TicketPercent } from "lucide-react";
import { Popover } from "@/components/common";
import { formatMoney } from "@/lib/formatMoney";
import type { ProductDetail } from "@/types/product";

/** Sample coupon with its conditions. Checkout does not take coupons yet. */
export default function CouponStrip({ coupon, currency }: Pick<ProductDetail, "coupon" | "currency">) {
  const amount = formatMoney(coupon.amount, currency);
  const minimum = formatMoney(coupon.minimumOrder, currency);

  return (
    <Popover
      title="Sample coupon"
      triggerClassName="w-full rounded-control bg-accent px-3 text-accent-foreground"
      triggerLabel={
        <>
          <TicketPercent aria-hidden="true" className="size-5" />
          <span className="flex-1 text-left">
            {amount} off orders over {minimum}
          </span>
          <ChevronRight aria-hidden="true" className="size-4" />
        </>
      }
    >
      <p className="text-sm">
        Code <span className="font-mono font-semibold">{coupon.code}</span>: {amount} off when the
        subtotal is {minimum} or more. Coupons cannot be used at checkout yet.
      </p>
    </Popover>
  );
}
