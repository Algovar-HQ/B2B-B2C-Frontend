// coding-standard: maintained
import { getDestinationCountries } from "@/services/destination";
import AccountSettings from "./AccountSettings";

/** The settings load in the browser, which holds the session; the lists of choices come from here. */
export default async function SettingsView() {
  const { suggested, others } = await getDestinationCountries();
  const timeZones = Intl.supportedValuesOf("timeZone").map((zone) => ({
    value: zone,
    label: zone.replaceAll("_", " "),
  }));

  return <AccountSettings countries={[...suggested, ...others]} timeZones={timeZones} />;
}
