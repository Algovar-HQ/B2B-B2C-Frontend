// coding-standard: maintained
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, type FieldValues, type Path } from "react-hook-form";
import { Button } from "@/components/ui";
import { ActionError } from "@/lib/callAction";
import { cn } from "@/lib/utils";
import type { FormResult } from "@/types/form";
import FormFields from "./FormFields";
import type { FormProps } from "./types";

/** Schema-driven form submitted through a mutation hook. See the `form` skill. */
export default function Form<Values extends FieldValues, Result extends FormResult = FormResult>({
  schema,
  defaultValues,
  mutation,
  onSuccess,
  sections,
  submitLabel,
  wideSubmit,
  submitVariant,
  children,
}: FormProps<Values, Result>) {
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues,
    // New defaults from the server reach the fields the user has not touched.
    values: defaultValues as Values,
    resetOptions: { keepDirtyValues: true },
  });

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
        className={sections && cn("flex flex-col", submitVariant ? "gap-4" : "gap-8")}
      >
        {sections ? (
          <>
            <FormFields schema={schema} sections={sections} compact={Boolean(submitVariant)} />
            <div>
              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                variant={submitVariant}
                size={submitVariant && "md"}
                className={wideSubmit ? "w-full" : undefined}
              >
                {submitLabel}
              </Button>
            </div>
          </>
        ) : (
          children
        )}
      </form>
    </FormProvider>
  );
}
