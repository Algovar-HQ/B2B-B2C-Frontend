// coding-standard: maintained
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Alert, Button, Input, Select, Textarea } from "@/components/ui";
import { checkCheckoutDetails } from "@/lib/actions/checkout";
import { createCheckoutSchema, type CheckoutDetails } from "@/lib/schemas/checkout";
import type { Market } from "@/types/market";
import CheckoutField from "./CheckoutField";

type CheckoutFormProps = {
  markets: (Market & { name: string })[];
};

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

const legendClassName = "mb-4 text-lg font-semibold text-foreground";

export default function CheckoutForm({ markets }: CheckoutFormProps) {
  const schema = useMemo(() => createCheckoutSchema(markets), [markets]);
  const [outcome, setOutcome] = useState<{ error?: string }>();
  const { register, handleSubmit, control, resetField, setError, formState } =
    useForm<CheckoutDetails>({
      resolver: zodResolver(schema),
      defaultValues: emptyDetails,
    });
  const country = useWatch({ control, name: "country" });
  const market = markets.find((item) => item.country === country);

  const field = (name: keyof CheckoutDetails) => ({
    id: name,
    "aria-invalid": Boolean(formState.errors[name]),
    "aria-describedby": `${name}-message`,
  });
  const message = (name: keyof CheckoutDetails) => ({
    id: name,
    error: formState.errors[name]?.message,
  });

  const submit = handleSubmit(
    async (details) => {
      const { fieldErrors, error } = await checkCheckoutDetails(details).catch(() => ({
        fieldErrors: undefined,
        error: "Your details could not be checked. Check your connection, then try again.",
      }));
      const invalid = Object.entries(fieldErrors ?? {}) as [keyof CheckoutDetails, string[]][];
      invalid.forEach(([name, [text]], index) =>
        setError(name, { message: text }, { shouldFocus: index === 0 }),
      );
      setOutcome(invalid.length > 0 ? undefined : { error });
    },
    () => setOutcome(undefined),
  );

  return (
    // method="post" keeps personal details out of the URL if JavaScript has not loaded yet.
    <form
      method="post"
      noValidate
      onSubmit={submit}
      onChange={() => setOutcome(undefined)}
      className="flex flex-col gap-8"
    >
      <fieldset>
        <legend className={legendClassName}>Contact</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <CheckoutField label="Email" {...message("email")}>
            <Input type="email" autoComplete="email" {...field("email")} {...register("email")} />
          </CheckoutField>
          <CheckoutField label="Phone" hint="Include the country code" {...message("phone")}>
            <Input type="tel" autoComplete="tel" {...field("phone")} {...register("phone")} />
          </CheckoutField>
        </div>
      </fieldset>

      <fieldset>
        <legend className={legendClassName}>Delivery address</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <CheckoutField label="Destination country" {...message("country")}>
            <Select
              autoComplete="country"
              {...field("country")}
              {...register("country", {
                onChange: () => {
                  resetField("region");
                  resetField("postalCode");
                },
              })}
            >
              <option value="">Choose a country</option>
              {markets.map((item) => (
                <option key={item.country} value={item.country}>
                  {item.name}
                </option>
              ))}
            </Select>
          </CheckoutField>
          <CheckoutField label="Full name" {...message("fullName")}>
            <Input autoComplete="name" {...field("fullName")} {...register("fullName")} />
          </CheckoutField>
          <CheckoutField label="Street address" {...message("line1")}>
            <Input autoComplete="address-line1" {...field("line1")} {...register("line1")} />
          </CheckoutField>
          <CheckoutField label="Apartment, floor or unit (optional)" {...message("line2")}>
            <Input autoComplete="address-line2" {...field("line2")} {...register("line2")} />
          </CheckoutField>
          <CheckoutField label="City" {...message("city")}>
            <Input autoComplete="address-level2" {...field("city")} {...register("city")} />
          </CheckoutField>
          {market?.region && (
            <CheckoutField
              label={market.region.label + (market.region.required ? "" : " (optional)")}
              {...message("region")}
            >
              <Input autoComplete="address-level1" {...field("region")} {...register("region")} />
            </CheckoutField>
          )}
          {market?.postalCode && (
            <CheckoutField
              label={market.postalCode.label}
              hint={`For example ${market.postalCode.example}`}
              {...message("postalCode")}
            >
              <Input autoComplete="postal-code" {...field("postalCode")} {...register("postalCode")} />
            </CheckoutField>
          )}
        </div>
      </fieldset>

      <CheckoutField label="Order notes (optional)" {...message("notes")}>
        <Textarea {...field("notes")} {...register("notes")} />
      </CheckoutField>

      <div className="flex flex-col items-start gap-4">
        {outcome?.error && <Alert tone="error" title={outcome.error} />}
        {outcome && !outcome.error && (
          <Alert tone="success" title="Your details are complete">
            No order was placed. Shipping, tax and payment are not available yet.
          </Alert>
        )}
        <Button type="submit" disabled={formState.isSubmitting}>
          Check details
        </Button>
      </div>
    </form>
  );
}
