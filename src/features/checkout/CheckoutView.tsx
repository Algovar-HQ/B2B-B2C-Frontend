// coding-standard: maintained
import { redirect } from "next/navigation";
import { Alert } from "@/components/ui";
import { getCart } from "@/services/cart";
import { getDestination } from "@/services/destination";
import { getMarkets } from "@/services/markets";
import CheckoutForm from "./CheckoutForm";
import OrderSummary from "./OrderSummary";

export default async function CheckoutView() {
  const [{ items, currency, subtotal }, markets, destination] = await Promise.all([
    getCart(),
    getMarkets(),
    getDestination(),
  ]);
  if (!currency) redirect("/cart");

  return (
    <div className="grid items-start gap-6 lg:grid-cols-3">
      <div className="flex flex-col gap-6 lg:col-span-2">
        <Alert title="Orders cannot be placed yet">
          You can fill in and check your details. Nothing is saved.
        </Alert>
        <CheckoutForm markets={markets} country={destination?.market?.country} />
      </div>
      <OrderSummary items={items} currency={currency} subtotal={subtotal} />
    </div>
  );
}
