// coding-standard: maintained
import { countryName } from "@/lib/countryName";
import type { OrderAddress } from "@/types/order";

export default function AddressText({ address }: { address: OrderAddress }) {
  const { fullName, line1, line2, city, region, postalCode, country, phone } = address;
  const place = [city, region, postalCode].filter(Boolean).join(", ");

  return (
    <address className="text-sm not-italic">
      {[fullName, line1, line2, place, countryName(country), phone].filter(Boolean).map((line) => (
        <span key={line} className="block">{line}</span>
      ))}
    </address>
  );
}
