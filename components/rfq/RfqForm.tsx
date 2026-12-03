// coding-standard: maintained
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField, FormSection, MarketSelect } from "@/components/common";
import { Input, Select, Textarea } from "@/components/ui";
import { checkRfqDetails } from "@/lib/actions/rfq";
import { createRfqSchema, type RfqDetails } from "@/lib/schemas/rfq";
import type { Market } from "@/types/market";

type RfqFormProps = {
  markets: Market[];
  units: string[];
  currency: string;
  /** Values taken from the product page the buyer came from. */
  initial?: Pick<RfqDetails, "product" | "quantity" | "unit">;
};

export default function RfqForm({ markets, units, currency, initial }: RfqFormProps) {
  return (
    <Form<RfqDetails>
      resolver={zodResolver(createRfqSchema(markets, units))}
      defaultValues={{
        product: "",
        quantity: "",
        unit: units[0],
        targetPrice: "",
        details: "",
        country: "",
        neededBy: "",
        company: "",
        email: "",
        ...initial,
      }}
      action={checkRfqDetails}
      submitLabel="Check request"
      successTitle="Your request is complete"
      successText="It was not sent. Sending requests to suppliers is not available yet."
    >
      <FormSection title="What you need">
        <div className="sm:col-span-2">
          <FormField<RfqDetails> name="product" label="Product">
            {(control) => <Input {...control} />}
          </FormField>
        </div>
        <FormField<RfqDetails> name="quantity" label="Quantity">
          {(control) => <Input inputMode="numeric" {...control} />}
        </FormField>
        <FormField<RfqDetails> name="unit" label="Unit">
          {(control) => (
            <Select {...control}>
              {units.map((unit) => (
                <option key={unit}>{unit}</option>
              ))}
            </Select>
          )}
        </FormField>
        <div className="sm:col-span-2">
          <FormField<RfqDetails>
            name="details"
            label="Requirements"
            hint="Material, size, color, packaging, logo or certificates"
          >
            {(control) => <Textarea {...control} />}
          </FormField>
        </div>
        <FormField<RfqDetails>
          name="targetPrice"
          label={`Target price per unit in ${currency} (optional)`}
        >
          {(control) => <Input inputMode="decimal" {...control} />}
        </FormField>
      </FormSection>

      <FormSection title="Delivery">
        <FormField<RfqDetails> name="country" label="Destination country">
          {(control) => <MarketSelect markets={markets} {...control} />}
        </FormField>
        <FormField<RfqDetails> name="neededBy" label="Needed by (optional)">
          {(control) => <Input type="date" {...control} />}
        </FormField>
      </FormSection>

      <FormSection title="Your business">
        <FormField<RfqDetails> name="company" label="Company name">
          {(control) => <Input autoComplete="organization" {...control} />}
        </FormField>
        <FormField<RfqDetails> name="email" label="Email">
          {(control) => <Input type="email" autoComplete="email" {...control} />}
        </FormField>
      </FormSection>
    </Form>
  );
}
