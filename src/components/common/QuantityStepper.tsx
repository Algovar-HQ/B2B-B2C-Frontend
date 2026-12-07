// coding-standard: maintained
"use client";

import { Minus, Plus } from "lucide-react";
import type { ComponentProps } from "react";
import { Button, Input } from "@/components/ui";
import { cn } from "@/lib/utils";

type QuantityStepperProps = Omit<ComponentProps<"input">, "value" | "onChange"> & {
  value: string;
  onChange: (value: string) => void;
  minOrder: number;
  orderIncrement: number;
  /** Buttons without a border inside one round box, as in the cart of the reference site. */
  pill?: boolean;
};

const roundClassName =
  "size-8 min-h-0 rounded-full border-border-strong p-0 hover:border-cta hover:bg-cta hover:text-primary-foreground disabled:border-border disabled:bg-border disabled:text-subtle disabled:opacity-100";

const pillButtonClassName = "size-9 min-h-0 rounded-full p-0 hover:bg-muted disabled:text-subtle disabled:opacity-100";

/** Quantity between two round buttons, as on the reference site, that follow the order rules. Any number can still be typed. */
export default function QuantityStepper({
  value,
  onChange,
  minOrder,
  orderIncrement,
  pill = false,
  ...control
}: QuantityStepperProps) {
  const quantity = Number(value) || 0;
  const steps = (quantity - minOrder) / orderIncrement;
  // A typed quantity between two steps goes to the nearest step in the chosen direction.
  const change = (nextSteps: number) =>
    onChange(String(minOrder + Math.max(0, nextSteps) * orderIncrement));
  const buttonProps = pill
    ? { variant: "ghost" as const, className: pillButtonClassName }
    : { variant: "outline" as const, className: roundClassName };

  return (
    <div className={cn("flex items-center", pill && "h-10 rounded-full border border-border-strong bg-surface px-px")}>
      <Button
        {...buttonProps}
        aria-label="Decrease quantity"
        disabled={quantity <= minOrder}
        onClick={() => change(Math.ceil(steps) - 1)}
      >
        <Minus aria-hidden="true" className="size-4" />
      </Button>
      <Input
        {...control}
        inputMode="numeric"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "h-8 min-h-0 border-0 bg-transparent px-1 text-center",
          pill ? "w-15 text-sm" : "w-14 text-base",
        )}
      />
      <Button
        {...buttonProps}
        aria-label="Increase quantity"
        onClick={() => change(Math.floor(steps) + 1)}
      >
        <Plus aria-hidden="true" className="size-4" />
      </Button>
    </div>
  );
}
