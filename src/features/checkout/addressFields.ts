// coding-standard: maintained
import type { FieldConfig } from "@/components/common";
import { marketOptions } from "@/lib/marketOptions";
import type { CheckoutDetails } from "@/schemas/checkout.schema";
import type { Market } from "@/types/market";

/** One region and one postal code field per country. Only those of the chosen country show. */
function countryFields({ country, region, postalCode }: Market): FieldConfig<CheckoutDetails>[] {
  const showWhen = (values: CheckoutDetails) => values.country === country;
  const fields: FieldConfig<CheckoutDetails>[] = [];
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

export function addressFields(markets: Market[]): FieldConfig<CheckoutDetails>[] {
  return [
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
}
