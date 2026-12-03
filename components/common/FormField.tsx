// coding-standard: maintained
"use client";

import { useId, type ReactNode } from "react";
import {
  useFormContext,
  type FieldValues,
  type Path,
  type UseFormRegisterReturn,
} from "react-hook-form";
import { Label } from "@/components/ui";

type ControlProps = UseFormRegisterReturn & {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby": string;
};

type FormFieldProps<Values extends FieldValues> = {
  name: Path<Values>;
  label: string;
  hint?: string;
  onChange?: () => void;
  children: (controlProps: ControlProps) => ReactNode;
};

/** Label, control, hint and error inside a `Form`. Spread the given props on the control. */
export default function FormField<Values extends FieldValues>({
  name,
  label,
  hint,
  onChange,
  children,
}: FormFieldProps<Values>) {
  const { register, getFieldState, formState } = useFormContext<Values>();
  const { error } = getFieldState(name, formState);
  // Not the field name: Next.js keeps the previous page hidden in the DOM, so names can repeat.
  const id = useId();
  const messageId = `${id}-message`;

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children({
        ...register(name, { onChange }),
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": messageId,
      })}
      <p id={messageId} className="text-xs">
        {error ? (
          <span className="text-accent-foreground">{error.message}</span>
        ) : (
          <span className="text-muted-foreground">{hint}</span>
        )}
      </p>
    </div>
  );
}
