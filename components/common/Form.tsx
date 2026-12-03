// coding-standard: maintained
"use client";

import { useLayoutEffect, useState, type ReactNode } from "react";
import {
  FormProvider,
  useForm,
  type DefaultValues,
  type FieldValues,
  type Path,
  type Resolver,
} from "react-hook-form";
import { Alert, Button } from "@/components/ui";
import type { FormResult } from "@/types/form";

type FormProps<Values extends FieldValues> = {
  resolver: Resolver<Values>;
  defaultValues: DefaultValues<Values>;
  action: (values: Values) => Promise<FormResult<Values>>;
  submitLabel: string;
  /** Leave both out when the action never ends with a message, such as a redirect. */
  successTitle?: string;
  successText?: string;
  children: ReactNode;
};

/** React Hook Form wired to a Server Action. Put `FormField`s inside. */
export default function Form<Values extends FieldValues>({
  resolver,
  defaultValues,
  action,
  submitLabel,
  successTitle,
  successText,
  children,
}: FormProps<Values>) {
  const form = useForm<Values>({ resolver, defaultValues });
  const [outcome, setOutcome] = useState<{ error?: string }>();

  // Next.js keeps a page hidden after navigation. Coming back must not show an old message.
  useLayoutEffect(() => () => setOutcome(undefined), []);

  const submit = form.handleSubmit(
    async (values) => {
      const { fieldErrors, error }: FormResult<Values> = await action(values).catch(() => ({
        error: "Your details could not be checked. Check your connection, then try again.",
      }));
      const invalid = Object.entries(fieldErrors ?? {}) as [Path<Values>, string[]][];
      invalid.forEach(([name, [message]], index) =>
        form.setError(name, { message }, { shouldFocus: index === 0 }),
      );
      setOutcome(invalid.length > 0 ? undefined : { error });
    },
    () => setOutcome(undefined),
  );

  return (
    <FormProvider {...form}>
      {/* method="post" keeps personal details out of the URL if JavaScript has not loaded yet. */}
      <form
        method="post"
        noValidate
        onSubmit={submit}
        onChange={() => setOutcome(undefined)}
        className="flex flex-col gap-8"
      >
        {children}
        <div className="flex flex-col items-start gap-4">
          {outcome?.error && <Alert tone="error" title={outcome.error} />}
          {outcome && !outcome.error && successTitle && (
            <Alert tone="success" title={successTitle}>
              {successText}
            </Alert>
          )}
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {submitLabel}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
