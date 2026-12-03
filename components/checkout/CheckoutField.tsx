// coding-standard: maintained
import type { ReactNode } from "react";
import { Label } from "@/components/ui";

type CheckoutFieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
};

/** Label, control, hint and error. The control points to them with `aria-describedby`. */
export default function CheckoutField({ id, label, error, hint, children }: CheckoutFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      <p id={`${id}-message`} className="text-xs">
        {error ? (
          <span className="text-accent-foreground">{error}</span>
        ) : (
          <span className="text-muted-foreground">{hint}</span>
        )}
      </p>
    </div>
  );
}
