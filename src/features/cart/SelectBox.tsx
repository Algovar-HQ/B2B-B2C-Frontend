// coding-standard: maintained
"use client";

import { Check, Minus } from "lucide-react";
import { Checkbox } from "@/components/ui";
import { useSetCartSelection } from "@/hooks/queries/use-cart";

type SelectBoxProps = {
  /** The lines it ticks or unticks together. */
  keys: string[];
  /** How many of them are ticked now. */
  selectedCount: number;
  /** Name for screen readers, such as "Select all variations". */
  label: string;
};

/** Black 24px tick box of the cart page with a thin white check. Half ticked while only some of its lines are. */
export default function SelectBox({ keys, selectedCount, label }: SelectBoxProps) {
  const { mutate, isPending, variables } = useSetCartSelection();
  const all = selectedCount === keys.length;
  // Shows the new state at once while the server saves it.
  const checked = isPending ? Boolean(variables?.selected) : all;
  const partly = !isPending && selectedCount > 0 && !all;

  return (
    <span className="relative flex size-6 shrink-0">
      <Checkbox
        aria-label={label}
        checked={checked}
        ref={(box) => {
          if (box) box.indeterminate = partly;
        }}
        onChange={() => mutate({ keys, selected: !all })}
        className="peer size-6 appearance-none rounded-control border border-border-strong bg-surface checked:border-foreground checked:bg-foreground indeterminate:border-foreground indeterminate:bg-foreground"
      />
      <Check
        aria-hidden="true"
        strokeWidth={3}
        className="pointer-events-none absolute inset-1.5 hidden size-3 text-surface peer-checked:block peer-indeterminate:hidden"
      />
      <Minus
        aria-hidden="true"
        strokeWidth={3}
        className="pointer-events-none absolute inset-1.5 hidden size-3 text-surface peer-indeterminate:block"
      />
    </span>
  );
}
