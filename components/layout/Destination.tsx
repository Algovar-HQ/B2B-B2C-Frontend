// coding-standard: maintained
import { Suspense } from "react";
import { getDestination } from "@/lib/data/destination";
import { getMarkets } from "@/lib/data/markets";
import DestinationPicker from "./DestinationPicker";

async function ChosenDestination() {
  const [markets, destination] = await Promise.all([getMarkets(), getDestination()]);
  return <DestinationPicker markets={markets} country={destination?.country} />;
}

/** Shows the delivery country and lets the shopper change it. */
export default function Destination() {
  return (
    <Suspense fallback={<span className="text-muted-foreground">Deliver to</span>}>
      <ChosenDestination />
    </Suspense>
  );
}
