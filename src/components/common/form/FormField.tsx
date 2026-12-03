// coding-standard: maintained
"use client";

import { useId, useLayoutEffect } from "react";
import { useFormContext, type FieldValues } from "react-hook-form";
import { Label } from "@/components/ui";
import { cn } from "@/lib/utils";
import FormControl from "./FormControl";
import type { FieldConfig } from "./types";

type FormFieldProps<Values extends FieldValues> = {
  field: FieldConfig<Values>;
  required: boolean;
};

/** Label, control and the hint or error below it. */
export default function FormField<Values extends FieldValues>({
  field,
  required,
}: FormFieldProps<Values>) {
  const { getFieldState, formState, resetField } = useFormContext<Values>();
  // Not the field name: Next.js keeps the previous page hidden in the DOM, so names can repeat.
  const id = useId();
  const messageId = `${id}-message`;
  const { name, type } = field;
  const error = getFieldState(name, formState).error?.message;

  // Do not leave a typed password in a page that Next.js keeps hidden after navigation.
  useLayoutEffect(() => {
    if (type === "password") return () => resetField(name);
  }, [type, name, resetField]);

  const label = (
    <>
      {field.label}
      {required && (
        <span aria-hidden="true" className="text-accent-foreground">
          {" *"}
        </span>
      )}
    </>
  );
  const control = (
    <FormControl
      field={field}
      id={id}
      messageId={messageId}
      invalid={Boolean(error)}
      required={required}
    />
  );
  const message = (
    <p
      id={messageId}
      className={cn("text-xs", error ? "text-accent-foreground" : "text-muted-foreground")}
    >
      {error ?? field.description}
    </p>
  );

  if (type === "radio") {
    return (
      <fieldset aria-describedby={messageId}>
        <legend className="mb-1.5 text-xs font-medium text-foreground">{label}</legend>
        {control}
        {message}
      </fieldset>
    );
  }
  if (type === "checkbox") {
    return (
      <div>
        <Label htmlFor={id} className="flex min-h-11 items-center gap-3 text-sm font-normal">
          {control}
          <span>{label}</span>
        </Label>
        {message}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {control}
      {message}
    </div>
  );
}
