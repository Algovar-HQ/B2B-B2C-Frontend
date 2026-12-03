// coding-standard: maintained
import { Suspense } from "react";
import { Text } from "@/components/ui";
import { getDestination } from "@/services/destination";
import { getMarkets } from "@/services/markets";
import DestinationPicker from "./DestinationPicker";

async function ChosenDestination() {
  const [markets, destination] = await Promise.all([getMarkets(), getDestination()]);
  return <DestinationPicker markets={markets} country={destination?.country} />;
}

/** Shows the delivery country and lets the shopper change it. */
export default function Destination() {
  return (
    <Suspense fallback={<Text tone="muted">Deliver to</Text>}>
      <ChosenDestination />
    </Suspense>
  );
}
