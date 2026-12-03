// coding-standard: maintained
"use client";

import { Minus, Plus } from "lucide-react";
import type { ComponentProps } from "react";
import { Button, Input } from "@/components/ui";

type QuantityStepperProps = Omit<ComponentProps<"input">, "value" | "onChange"> & {
  value: string;
  onChange: (value: string) => void;
  minOrder: number;
  orderIncrement: number;
};

/** Quantity with buttons that follow the order rules. Any number can still be typed. */
export default function QuantityStepper({
  value,
  onChange,
  minOrder,
  orderIncrement,
  ...control
}: QuantityStepperProps) {
  const quantity = Number(value) || 0;

  return (
    <div className="flex">
      <Button
        variant="outline"
        size="icon"
        aria-label="Decrease quantity"
        disabled={quantity <= minOrder}
        onClick={() => onChange(String(Math.max(minOrder, quantity - orderIncrement)))}
        className="rounded-r-none"
      >
        <Minus aria-hidden="true" className="size-4" />
      </Button>
      <Input
        {...control}
        inputMode="numeric"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        // `relative` keeps the focus outline above the buttons.
        className="relative w-20 rounded-none border-x-0 border-border-strong text-center"
      />
      <Button
        variant="outline"
        size="icon"
        aria-label="Increase quantity"
        onClick={() => onChange(String(Math.max(minOrder, quantity + orderIncrement)))}
        className="rounded-l-none"
      >
        <Plus aria-hidden="true" className="size-4" />
      </Button>
    </div>
  );
}
