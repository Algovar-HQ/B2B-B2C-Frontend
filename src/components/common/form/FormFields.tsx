// coding-standard: maintained
"use client";

import { useFormContext, useWatch, type FieldValues } from "react-hook-form";
import type { ZodType } from "zod";
import { Title } from "@/components/ui";
import { cn } from "@/lib/utils";
import FormField from "./FormField";
import type { FieldConfig, FormSection } from "./types";

/** A field is required when its schema rejects the empty value. */
function isRequired<Values extends FieldValues>(schema: ZodType, field: FieldConfig<Values>) {
  if (field.required !== undefined) return field.required;
  const { shape } = schema as ZodType & { shape?: Record<string, ZodType> };
  const fieldSchema = shape?.[field.name];
  if (!fieldSchema) return false;
  const emptyValues = { checkbox: false, file: undefined } as Record<string, unknown>;
  return !fieldSchema.safeParse(field.type in emptyValues ? emptyValues[field.type] : "").success;
}

type FormFieldsProps<Values extends FieldValues> = {
  schema: ZodType<Values, Values>;
  sections: FormSection<Values>[];
  /** Fields 10px apart, as in the header panels. */
  compact?: boolean;
};

/** The sections of a `Form`. Only a form with its own layout renders it directly. */
export default function FormFields<Values extends FieldValues>({
  schema,
  sections,
  compact,
}: FormFieldsProps<Values>) {
  const { control } = useFormContext<Values>();
  const values = useWatch({ control }) as Values;

  return sections.map(({ title, columns, fields }, sectionIndex) => (
    <fieldset key={title ?? sectionIndex}>
      {title && (
        <Title level={3} as="legend" className="mb-4">{title}</Title>
      )}
      <div className={cn("grid", compact ? "gap-1" : "gap-4", columns === 2 && "sm:grid-cols-2")}>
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
  ));
}
