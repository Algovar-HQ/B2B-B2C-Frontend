// coding-standard: maintained
import type { ReactNode } from "react";

/** Titled group of form fields, two columns from the `sm` breakpoint. */
export default function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-4 text-lg font-semibold text-foreground">{title}</legend>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}
