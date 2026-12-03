// coding-standard: maintained
import { marketOptions } from "@/lib/marketOptions";
import type { AddressDetails } from "@/schemas/address.schema";
import type { Market } from "@/types/market";
import type { FieldConfig } from "./form/types";

/** One region and one postal code field per country. Only those of the chosen country show. */
function countryFields({ country, region, postalCode }: Market): FieldConfig<AddressDetails>[] {
  const showWhen = (values: AddressDetails) => values.country === country;
  const fields: FieldConfig<AddressDetails>[] = [];
  if (region) {
    fields.push({
      name: "region",
      type: "text",
      label: region.label,
      required: region.required,
      showWhen,
      inputProps: { autoComplete: "address-level1" },
    });
  }
  if (postalCode) {
    fields.push({
      name: "postalCode",
      type: "text",
      label: postalCode.label,
      description: `For example ${postalCode.example}`,
      required: postalCode.required,
      showWhen,
      inputProps: { autoComplete: "postal-code" },
    });
  }
  return fields;
}

/** Address fields for any form whose schema uses `addressShape`. */
export function addressFields<Values extends AddressDetails>(markets: Market[]) {
  const fields: FieldConfig<AddressDetails>[] = [
    {
      name: "country",
      type: "select",
      label: "Destination country",
      placeholder: "Choose a country",
      options: marketOptions(markets),
      inputProps: { autoComplete: "country" },
      onChange: (form) => {
        form.resetField("region");
        form.resetField("postalCode");
      },
    },
    { name: "fullName", type: "text", label: "Full name", inputProps: { autoComplete: "name" } },
    {
      name: "line1",
      type: "text",
      label: "Street address",
      inputProps: { autoComplete: "address-line1" },
    },
    {
      name: "line2",
      type: "text",
      label: "Apartment, floor or unit",
      inputProps: { autoComplete: "address-line2" },
    },
    { name: "city", type: "text", label: "City", inputProps: { autoComplete: "address-level2" } },
    ...markets.flatMap(countryFields),
  ];
  // `Values` has all these fields, which TypeScript cannot follow through `FieldConfig`.
  return fields as unknown as FieldConfig<Values>[];
}
