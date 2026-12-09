// coding-standard: maintained
"use client";

import { useEffect, useId, useLayoutEffect, useRef } from "react";
import { useFormContext, useWatch, type FieldValues } from "react-hook-form";
import { Label, Legend, Paragraph, Text } from "@/components/ui";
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
  const form = useFormContext<Values>();
  const { getFieldState, formState, resetField } = form;
  // Not the field name: Next.js keeps the previous page hidden in the DOM, so names can repeat.
  const id = useId();
  const messageId = `${id}-message`;
  const { name, type } = field;
  const error = getFieldState(name, formState).error?.message;

  const value = useWatch({ control: form.control, name });
  const previousValue = useRef(value);
  // Not the change event: new defaults from the server change the value without one.
  useEffect(() => {
    if (previousValue.current === value) return;
    previousValue.current = value;
    field.onChange?.(form);
  });

  // Do not leave a typed password in a page that Next.js keeps hidden after navigation.
  useLayoutEffect(() => {
    if (type === "password") return () => resetField(name);
  }, [type, name, resetField]);

  const label = (
    <>
      {field.label}
      {required && (
        <Text aria-hidden="true" tone="accent">
          {" *"}
        </Text>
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
    <Paragraph id={messageId} size="xs" tone={error ? "accent" : "muted"}>
      {error ?? field.description}
    </Paragraph>
  );

  if (type === "radio") {
    return (
      <fieldset aria-describedby={messageId}>
        <Legend className="mb-1.5">{label}</Legend>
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
      <Label htmlFor={id} className={field.hideLabel ? "sr-only" : undefined}>{label}</Label>
      {control}
      {message}
    </div>
  );
}
