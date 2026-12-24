// coding-standard: maintained
import { Text } from "@/components/ui";
import { sanitize } from "@/lib/utils";
import { getCart, getCartText } from "@/services/cart";
import CartEmpty from "./CartEmpty";
import CartGroup from "./CartGroup";
import CartSummary from "./CartSummary";
import SelectBox from "./SelectBox";

/** The cart: supplier cards with variation rows on the left, and sticky order summary on the right. */
export default async function CartView() {
  const [cart, text] = await Promise.all([getCart(), getCartText()]);
  const items = sanitize(cart?.items, "array");

  if (items.length === 0) {
    return (
      <CartEmpty
        heading={text?.empty?.text ?? "Your cart is empty."}
        ctaLabel={text?.empty?.link ?? "Browse products"}
      />
    );
  }

  return (
    <div className="flex flex-col items-start gap-6 lg:flex-row">
      <div className="w-full min-w-0 flex-1">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 shadow-surface">
          <SelectBox
            keys={items.map((item) => item?.key)}
            selectedCount={sanitize(cart?.selectedItems, "array").length}
            label={text?.selectAll ?? ""}
          />
          <Text className="text-sm font-semibold sm:text-base">
            {text?.selectAll} ({items.length})
          </Text>
        </div>

        <div className="mt-4 flex flex-col gap-4">
          {sanitize(cart?.groups, "array").map((group) => (
            <CartGroup
              key={group?.supplier?.slug ?? "none"}
              supplier={group?.supplier}
              products={group?.products}
              text={text}
            />
          ))}
        </div>
      </div>
      <CartSummary cart={cart} text={text?.summary} />
    </div>
  );
}
