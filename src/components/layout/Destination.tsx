// coding-standard: maintained
import { Suspense } from "react";
import { HoverPanel } from "@/components/common";
import CountryFlag from "@/components/common/CountryFlag";
import { Text } from "@/components/ui";
import { getDestination, getDestinationCountries } from "@/services/destination";
import { getMarkets } from "@/services/markets";
import DestinationPicker from "./DestinationPicker";

async function ChosenDestination({ inline }: { inline: boolean }) {
  const [markets, countries, destination] = await Promise.all([
    getMarkets(),
    getDestinationCountries(),
    getDestination(),
  ]);
  const country = destination?.country;

  return (
    <HoverPanel
      wide
      label={country ? `Deliver to ${country}` : "Choose delivery country"}
      trigger={
        <span className={inline ? "flex items-center gap-2 leading-4.5" : "flex flex-col items-start"}>
          <span className={inline ? undefined : "text-xs"}>Deliver to:</span>
          <span className="flex items-center gap-1 text-sm leading-4.5 font-semibold">
            {/* Rendered here on the server, so the browser never loads the other flags. */}
            {country && <CountryFlag code={country} className="h-3.5 w-5" />}
            {country ?? "Choose country"}
          </span>
        </span>
      }
    >
      <DestinationPicker
        markets={markets}
        countries={countries}
        country={country}
        postalCode={destination?.postalCode}
      />
    </HoverPanel>
  );
}

/** Shows the delivery country and lets the shopper change it. `inline` puts the label and the country on one line. */
export default function Destination({ inline = false }: { inline?: boolean }) {
  return (
    <Suspense fallback={<Text tone="muted">Deliver to</Text>}>
      <ChosenDestination inline={inline} />
    </Suspense>
  );
}
