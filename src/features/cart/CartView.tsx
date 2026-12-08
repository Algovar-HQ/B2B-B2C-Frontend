// coding-standard: maintained
import { EmptyState } from "@/components/common";
import { Text } from "@/components/ui";
import { sanitize } from "@/lib/utils";
import { getCart, getCartText } from "@/services/cart";
import CartGroup from "./CartGroup";
import CartSummary from "./CartSummary";
import SelectBox from "./SelectBox";

/** The cart as on the reference site: tick boxes for all, each supplier, product and variation, and the order summary. */
export default async function CartView() {
  const [cart, text] = await Promise.all([getCart(), getCartText()]);
  const items = sanitize(cart?.items, "array");

  if (items.length === 0) {
    return <EmptyState text={text?.empty?.text ?? ""} href="/search" linkLabel={text?.empty?.link ?? ""} />;
  }

  return (
    <div className="flex flex-col items-start gap-7 lg:flex-row">
      <div className="w-full min-w-0 flex-1">
        <div className="flex items-center gap-3 sm:gap-6">
          <SelectBox
            keys={items.map((item) => item?.key)}
            selectedCount={sanitize(cart?.selectedItems, "array").length}
            label={text?.selectAll ?? ""}
          />
          <div className="flex flex-1 items-center gap-5">
            <Text className="text-base leading-5.5 font-semibold">
              {text?.selectAll} ({items.length})
            </Text>
            <span aria-hidden="true" className="h-px flex-1 bg-border-strong" />
          </div>
        </div>
        {sanitize(cart?.groups, "array").map((group) => (
          <CartGroup
            key={group?.supplier?.slug ?? "none"}
            supplier={group?.supplier}
            products={group?.products}
            text={text}
          />
        ))}
      </div>
      <CartSummary cart={cart} text={text?.summary} />
    </div>
  );
}
