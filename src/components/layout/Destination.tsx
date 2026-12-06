// coding-standard: maintained
import * as flags from "country-flag-icons/react/3x2";
import { Suspense } from "react";
import { Text } from "@/components/ui";
import { getDestination } from "@/services/destination";
import { getMarkets } from "@/services/markets";
import DestinationPicker from "./DestinationPicker";

async function ChosenDestination() {
  const [markets, destination] = await Promise.all([getMarkets(), getDestination()]);
  const country = destination?.country;
  // Rendered here on the server, so the browser never loads the other flags.
  const Flag = country ? flags[country as keyof typeof flags] : undefined;

  return (
    <DestinationPicker
      markets={markets}
      country={country}
      flag={Flag && <Flag aria-hidden="true" className="h-3.5 w-5" />}
    />
  );
}

/** Shows the delivery country and lets the shopper change it. */
export default function Destination() {
  return (
    <Suspense fallback={<Text tone="muted">Deliver to</Text>}>
      <ChosenDestination />
    </Suspense>
  );
}
