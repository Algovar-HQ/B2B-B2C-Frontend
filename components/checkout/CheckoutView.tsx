// coding-standard: maintained
import { redirect } from "next/navigation";
import { Alert } from "@/components/ui";
import { countryName } from "@/lib/countryName";
import { getCart } from "@/lib/data/cart";
import { getMarkets } from "@/lib/data/markets";
import CheckoutForm from "./CheckoutForm";
import OrderSummary from "./OrderSummary";

export default async function CheckoutView() {
  const [{ items, currency, subtotal }, markets] = await Promise.all([getCart(), getMarkets()]);
  if (!currency) redirect("/cart");

  return (
    <div className="grid items-start gap-6 lg:grid-cols-3">
      <div className="flex flex-col gap-6 lg:col-span-2">
        <Alert title="Orders cannot be placed yet">
          You can fill in and check your details. Nothing is saved.
        </Alert>
        <CheckoutForm
          markets={markets.map((market) => ({ ...market, name: countryName(market.country) }))}
        />
      </div>
      <OrderSummary items={items} currency={currency} subtotal={subtotal} />
    </div>
  );
}
