// coding-standard: maintained
"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { FormField, FormSection, MarketSelect } from "@/components/common";
import { Input } from "@/components/ui";
import type { CheckoutDetails } from "@/lib/schemas/checkout";
import type { Market } from "@/types/market";

/** Delivery address. The chosen country decides the region and postal code fields. */
export default function AddressFields({ markets }: { markets: Market[] }) {
  const { control, resetField } = useFormContext<CheckoutDetails>();
  const country = useWatch({ control, name: "country" });
  const { region, postalCode } = markets.find((item) => item.country === country) ?? {};

  const clearCountryFields = () => {
    resetField("region");
    resetField("postalCode");
  };

  return (
    <FormSection title="Delivery address">
      <FormField<CheckoutDetails>
        name="country"
        label="Destination country"
        onChange={clearCountryFields}
      >
        {(props) => <MarketSelect markets={markets} {...props} />}
      </FormField>
      <FormField<CheckoutDetails> name="fullName" label="Full name">
        {(props) => <Input autoComplete="name" {...props} />}
      </FormField>
      <FormField<CheckoutDetails> name="line1" label="Street address">
        {(props) => <Input autoComplete="address-line1" {...props} />}
      </FormField>
      <FormField<CheckoutDetails> name="line2" label="Apartment, floor or unit (optional)">
        {(props) => <Input autoComplete="address-line2" {...props} />}
      </FormField>
      <FormField<CheckoutDetails> name="city" label="City">
        {(props) => <Input autoComplete="address-level2" {...props} />}
      </FormField>
      {region && (
        <FormField<CheckoutDetails>
          name="region"
          label={region.label + (region.required ? "" : " (optional)")}
        >
          {(props) => <Input autoComplete="address-level1" {...props} />}
        </FormField>
      )}
      {postalCode && (
        <FormField<CheckoutDetails>
          name="postalCode"
          label={postalCode.label}
          hint={`For example ${postalCode.example}`}
        >
          {(props) => <Input autoComplete="postal-code" {...props} />}
        </FormField>
      )}
    </FormSection>
  );
}
