// coding-standard: maintained
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useLayoutEffect, useState } from "react";
import {
  FormProvider,
  useForm,
  useWatch,
  type FieldValues,
  type Path,
} from "react-hook-form";
import type { ZodType } from "zod";
import { Alert, Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { FormResult } from "@/types/form";
import FormField from "./FormField";
import type { FieldConfig, FormProps } from "./types";

/** A field is required when its schema rejects the empty value. */
function isRequired<Values extends FieldValues>(schema: ZodType, field: FieldConfig<Values>) {
  if (field.required !== undefined) return field.required;
  const { shape } = schema as ZodType & { shape?: Record<string, ZodType> };
  const fieldSchema = shape?.[field.name];
  if (!fieldSchema) return false;
  return !fieldSchema.safeParse(field.type === "checkbox" ? false : "").success;
}

/** Schema-driven form submitted to a Server Action. See the `form` skill. */
export default function Form<Values extends FieldValues>({
  schema,
  defaultValues,
  action,
  sections,
  submitLabel,
  submitDisabled,
  footerClassName,
  successTitle,
  successText,
}: FormProps<Values>) {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues,
    // New defaults from the server reach the fields the user has not touched.
    values: defaultValues as Values,
    resetOptions: { keepDirtyValues: true },
  });
  const values = useWatch({ control: form.control }) as Values;
  const [outcome, setOutcome] = useState<{ error?: string }>();

  // Next.js keeps a page hidden after navigation. Coming back must not show an old message.
  useLayoutEffect(() => () => setOutcome(undefined), []);

  const submit = form.handleSubmit(
    async (submitted) => {
      const { fieldErrors, error }: FormResult<Values> = await action(submitted).catch(() => ({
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
        {sections.map(({ title, columns, fields }, sectionIndex) => (
          <fieldset key={title ?? sectionIndex}>
            {title && (
              <legend className="mb-4 text-lg font-semibold text-foreground">{title}</legend>
            )}
            <div className={cn("grid gap-4", columns === 2 && "sm:grid-cols-2")}>
              {fields.map((field, index) =>
                field.showWhen && !field.showWhen(values) ? null : (
                  // The index allows one name to appear in several exclusive variants.
                  <div
                    key={`${field.name}-${index}`}
                    className={cn("min-w-0", field.fullWidth && "col-span-full")}
                  >
                    <FormField field={field} required={isRequired(schema, field)} />
                  </div>
                ),
              )}
            </div>
          </fieldset>
        ))}

        <div className={cn("flex flex-col items-start gap-4", footerClassName)}>
          {outcome?.error && <Alert tone="error" title={outcome.error} />}
          {outcome && !outcome.error && successTitle && (
            <Alert tone="success" title={successTitle}>
              {successText}
            </Alert>
          )}
          <Button type="submit" disabled={submitDisabled || form.formState.isSubmitting}>
            {submitLabel}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
