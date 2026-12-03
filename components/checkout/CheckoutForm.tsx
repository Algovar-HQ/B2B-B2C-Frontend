// coding-standard: maintained
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField, FormSection } from "@/components/common";
import { Input, Textarea } from "@/components/ui";
import { checkCheckoutDetails } from "@/lib/actions/checkout";
import { createCheckoutSchema, type CheckoutDetails } from "@/lib/schemas/checkout";
import type { Market } from "@/types/market";
import AddressFields from "./AddressFields";

const emptyDetails: CheckoutDetails = {
  email: "",
  phone: "",
  fullName: "",
  country: "",
  line1: "",
  line2: "",
  city: "",
  region: "",
  postalCode: "",
  notes: "",
};

export default function CheckoutForm({ markets }: { markets: Market[] }) {
  return (
    <Form<CheckoutDetails>
      resolver={zodResolver(createCheckoutSchema(markets))}
      defaultValues={emptyDetails}
      action={checkCheckoutDetails}
      submitLabel="Check details"
      successTitle="Your details are complete"
      successText="No order was placed. Shipping, tax and payment are not available yet."
    >
      <FormSection title="Contact">
        <FormField<CheckoutDetails> name="email" label="Email">
          {(control) => <Input type="email" autoComplete="email" {...control} />}
        </FormField>
        <FormField<CheckoutDetails> name="phone" label="Phone" hint="Include the country code">
          {(control) => <Input type="tel" autoComplete="tel" {...control} />}
        </FormField>
      </FormSection>

      <AddressFields markets={markets} />

      <FormField<CheckoutDetails> name="notes" label="Order notes (optional)">
        {(control) => <Textarea {...control} />}
      </FormField>
    </Form>
  );
}
