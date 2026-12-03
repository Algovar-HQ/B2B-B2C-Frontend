// coding-standard: maintained
"use client";

import type { ComponentProps } from "react";
import { useWatch } from "react-hook-form";
import { Input, Text } from "@/components/ui";
import type { ContactDetails } from "@/schemas/businessAccount.schema";
import type { Market } from "@/types/market";

type PhoneInputProps = ComponentProps<"input"> & { markets: Market[] };

/** Shows the dial code of the chosen country before the number. */
export default function PhoneInput({ markets, ...control }: PhoneInputProps) {
  const country = useWatch<ContactDetails, "country">({ name: "country" });
  const dialCode = markets.find((market) => market.country === country)?.dialCode;

  return (
    <div className="relative">
      {dialCode && (
        <Text size="sm" className="absolute inset-y-0 left-3 flex items-center">
          {dialCode}
        </Text>
      )}
      <Input
        type="tel"
        autoComplete={dialCode ? "tel-national" : "tel"}
        className={dialCode && "pl-14"}
        {...control}
      />
    </div>
  );
}
