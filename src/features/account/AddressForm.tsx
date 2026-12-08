// coding-standard: maintained
"use client";

import { addressFields, Form } from "@/components/common";
import { useSaveAddress } from "@/hooks/queries/use-account";
import { createAddressSchema, type SavedAddressDetails } from "@/schemas/account.schema";
import type { Market } from "@/types/market";

type AddressFormProps = { markets: Market[]; address?: SavedAddressDetails };

const emptyAddress: SavedAddressDetails = {
  fullName: "",
  country: "",
  line1: "",
  line2: "",
  city: "",
  region: "",
  postalCode: "",
  phone: "",
  defaultShipping: false,
  defaultBilling: false,
};

/** New address, or the given one to edit. */
export default function AddressForm({ markets, address = emptyAddress }: AddressFormProps) {
  return (
    <Form
      schema={createAddressSchema(markets)}
      defaultValues={address}
      mutation={useSaveAddress()}
      submitLabel="Save address"
      sections={[
        {
          fields: [
            ...addressFields<SavedAddressDetails>(markets),
            {
              name: "phone",
              type: "tel",
              label: "Phone",
              description: "Include the country code",
              inputProps: { autoComplete: "tel" },
            },
            { name: "defaultShipping", type: "checkbox", label: "Use for delivery" },
            { name: "defaultBilling", type: "checkbox", label: "Use for invoices" },
          ],
        },
      ]}
    />
  );
}
