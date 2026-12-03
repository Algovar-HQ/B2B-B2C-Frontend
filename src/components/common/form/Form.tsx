// coding-standard: maintained
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  FormProvider,
  useForm,
  useWatch,
  type FieldValues,
  type Path,
} from "react-hook-form";
import type { ZodType } from "zod";
import { Button } from "@/components/ui";
import { ActionError } from "@/lib/callAction";
import { cn } from "@/lib/utils";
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

/** Schema-driven form submitted through a mutation hook. See the `form` skill. */
export default function Form<Values extends FieldValues>({
  schema,
  defaultValues,
  mutation,
  onSuccess,
  sections,
  submitLabel,
  submitDisabled,
  footerClassName,
}: FormProps<Values>) {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues,
    // New defaults from the server reach the fields the user has not touched.
    values: defaultValues as Values,
    resetOptions: { keepDirtyValues: true },
  });
  const values = useWatch({ control: form.control }) as Values;

  const submit = form.handleSubmit((submitted) =>
    mutation.mutateAsync(submitted, { onSuccess }).catch((error) => {
      // `QueryProvider` shows the message. Only the fields are left to this form.
      if (!(error instanceof ActionError)) return;
      const invalid = Object.entries(error.fieldErrors) as [Path<Values>, string[]][];
      invalid.forEach(([name, [message]], index) =>
        form.setError(name, { message }, { shouldFocus: index === 0 }),
      );
    }),
  );

  return (
    <FormProvider {...form}>
      {/* method="post" keeps personal details out of the URL if JavaScript has not loaded yet. */}
      <form
        method="post"
        noValidate
        onSubmit={submit}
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

        <div className={cn("flex flex-col items-start", footerClassName)}>
          <Button type="submit" disabled={submitDisabled || form.formState.isSubmitting}>
            {submitLabel}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
