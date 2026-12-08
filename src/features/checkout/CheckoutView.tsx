// coding-standard: maintained
import { redirect } from "next/navigation";
import { getCart } from "@/services/cart";
import { getDestination } from "@/services/destination";
import { getMarkets } from "@/services/markets";
import CheckoutForm from "./CheckoutForm";
import OrderSummary from "./OrderSummary";

export default async function CheckoutView() {
  const [{ selectedItems, currency, subtotal }, markets, destination] = await Promise.all([
    getCart(),
    getMarkets(),
    getDestination(),
  ]);
  if (!currency || selectedItems.length === 0) redirect("/cart");

  return (
    <div className="grid items-start gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <CheckoutForm markets={markets} country={destination?.market?.country} />
      </div>
      <OrderSummary items={selectedItems} currency={currency} subtotal={subtotal} />
    </div>
  );
}
