// coding-standard: maintained
"use client";

import { useFormContext, useWatch } from "react-hook-form";
import { FormField } from "@/components/common";
import { Input, Label, Radio } from "@/components/ui";
import type { RegisterDetails } from "@/lib/schemas/auth";

const accountTypes: { value: RegisterDetails["accountType"]; label: string; hint: string }[] = [
  { value: "customer", label: "Customer", hint: "Buy for yourself" },
  {
    value: "business",
    label: "Business",
    hint: "Source or sell for a company. Business accounts are reviewed before approval.",
  },
];

/** Account type choice. A business also gives its company name. */
export default function AccountTypeFields() {
  const { control, register } = useFormContext<RegisterDetails>();
  const accountType = useWatch({ control, name: "accountType" });

  return (
    <>
      <fieldset>
        <legend className="mb-1.5 text-xs font-medium text-foreground">Account type</legend>
        {accountTypes.map((type) => (
          <Label key={type.value} className="flex min-h-11 items-center gap-3 py-1 text-sm">
            <Radio value={type.value} className="shrink-0" {...register("accountType")} />
            <span>
              {type.label}
              <span className="block text-xs font-normal text-muted-foreground">{type.hint}</span>
            </span>
          </Label>
        ))}
      </fieldset>
      {accountType === "business" && (
        <FormField<RegisterDetails> name="company" label="Company name">
          {(props) => <Input autoComplete="organization" {...props} />}
        </FormField>
      )}
    </>
  );
}
