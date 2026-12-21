// coding-standard: maintained
import { Paragraph, Title } from "@/components/ui";
import type { ProductDetail } from "@/types/product";
import type { ChatContact } from "@/types/chat";
import BuyButtons from "./BuyButtons";
import { OrderProtection } from "@/components/product";
import OrderSubtotal from "./OrderSubtotal";

type OrderPanelProps = {
  product: ProductDetail;
  supplier?: ChatContact;
};

/** Right column of the product page as on the reference site: shipping, the subtotal, order protection and the buttons. */
export default function OrderPanel({ product, supplier }: OrderPanelProps) {
  return (
    <aside
      aria-label="Order"
      className="flex flex-col gap-4 rounded-xl bg-surface p-5 shadow-card lg:sticky lg:top-(--layout-header-height)"
    >
      <div>
        <Title level={4} as="h2" className="leading-6 font-semibold">Shipping</Title>
        <Paragraph className="mt-3 leading-5">
          Shipping fee, tax and delivery date are not available yet. Request a quote to ask the supplier.
        </Paragraph>
      </div>
      <div className="border-t border-border pt-4">
        <OrderSubtotal minOrder={product?.minOrder} tiers={product?.tiers} currency={product?.currency} unit={product?.unit} />
      </div>
      <div className="border-t border-border pt-4">
        <OrderProtection />
      </div>
      <BuyButtons product={product} supplier={supplier} />
    </aside>
  );
}
