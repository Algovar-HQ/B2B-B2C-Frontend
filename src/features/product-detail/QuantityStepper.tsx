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

const roundClassName =
  "size-8 min-h-0 rounded-full border-border-strong p-0 hover:border-cta hover:bg-cta hover:text-primary-foreground disabled:border-border disabled:bg-border disabled:text-subtle disabled:opacity-100";

/** Quantity between two round buttons, as on the reference site, that follow the order rules. Any number can still be typed. */
export default function QuantityStepper({
  value,
  onChange,
  minOrder,
  orderIncrement,
  ...control
}: QuantityStepperProps) {
  const quantity = Number(value) || 0;
  const steps = (quantity - minOrder) / orderIncrement;
  // A typed quantity between two steps goes to the nearest step in the chosen direction.
  const change = (nextSteps: number) =>
    onChange(String(minOrder + Math.max(0, nextSteps) * orderIncrement));

  return (
    <div className="flex items-center">
      <Button
        variant="outline"
        aria-label="Decrease quantity"
        disabled={quantity <= minOrder}
        onClick={() => change(Math.ceil(steps) - 1)}
        className={roundClassName}
      >
        <Minus aria-hidden="true" className="size-4" />
      </Button>
      <Input
        {...control}
        inputMode="numeric"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-8 min-h-0 w-14 border-0 bg-transparent px-1 text-center text-base"
      />
      <Button
        variant="outline"
        aria-label="Increase quantity"
        onClick={() => change(Math.floor(steps) + 1)}
        className={roundClassName}
      >
        <Plus aria-hidden="true" className="size-4" />
      </Button>
    </div>
  );
}
