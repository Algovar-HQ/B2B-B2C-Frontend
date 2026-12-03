// coding-standard: maintained
"use client";

import { useLayoutEffect } from "react";
import { useFormContext } from "react-hook-form";
import { FormField } from "@/components/common";
import { Input } from "@/components/ui";

type PasswordFieldProps = {
  name: "password" | "confirmPassword";
  label: string;
  hint?: string;
  autoComplete: "current-password" | "new-password";
};

export default function PasswordField({ name, label, hint, autoComplete }: PasswordFieldProps) {
  const { resetField } = useFormContext();

  // Next.js keeps a page hidden after navigation. Do not leave a typed password in it.
  useLayoutEffect(() => () => resetField(name), [resetField, name]);

  return (
    <FormField name={name} label={label} hint={hint}>
      {(control) => <Input type="password" autoComplete={autoComplete} {...control} />}
    </FormField>
  );
}
