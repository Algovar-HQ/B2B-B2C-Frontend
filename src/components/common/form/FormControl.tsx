// coding-standard: maintained
"use client";

import Image from "next/image";
import { Controller, useFormContext, type FieldValues } from "react-hook-form";
import { Checkbox, Input, Label, Radio, Select, Text, Textarea } from "@/components/ui";
import type { FieldConfig } from "./types";

type FormControlProps<Values extends FieldValues> = {
  field: FieldConfig<Values>;
  id: string;
  messageId: string;
  invalid: boolean;
  required: boolean;
};

/** The control of one field, without its label and message. */
export default function FormControl<Values extends FieldValues>({
  field,
  id,
  messageId,
  invalid,
  required,
}: FormControlProps<Values>) {
  const form = useFormContext<Values>();
  const describe = { "aria-invalid": invalid, "aria-describedby": messageId };

  if (field.type === "custom") {
    return (
      <Controller
        control={form.control}
        name={field.name}
        render={({ field: { ref, value, onChange, onBlur } }) => (
          <>
            {field.render({
              ref,
              id,
              value,
              onBlur,
              ...describe,
              onChange: (next) => {
                onChange(next);
                field.onChange?.(form);
              },
            })}
          </>
        )}
      />
    );
  }

  if (field.type === "file") {
    return (
      <Controller
        control={form.control}
        name={field.name}
        render={({ field: { ref, onChange, onBlur } }) => (
          <Input
            ref={ref}
            id={id}
            type="file"
            accept={field.accept}
            className="py-2"
            onBlur={onBlur}
            onChange={(event) => onChange(event.target.files?.[0])}
            aria-required={required || undefined}
            {...describe}
          />
        )}
      />
    );
  }

  const registration = form.register(field.name, { onChange: () => field.onChange?.(form) });
  const control = { ...registration, ...describe, id, "aria-required": required || undefined };

  switch (field.type) {
    case "textarea":
      return <Textarea {...field.inputProps} {...control} />;
    case "select":
      return (
        <Select {...field.inputProps} {...control}>
          {field.placeholder && <option value="">{field.placeholder}</option>}
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      );
    case "radio":
      if (field.boxes) {
        return (
          <div className="flex flex-wrap gap-2">
            {field.options.map((option) => (
              <Label
                key={option.value}
                className="relative inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-control border border-border px-3 text-sm font-normal hover:border-border-strong has-checked:border-primary has-checked:font-semibold has-checked:text-primary-text has-focus-visible:outline-2 has-focus-visible:outline-ring"
              >
                <Radio value={option.value} className="sr-only" {...registration} />
                {option.image ? (
                  <>
                    <Image src={option.image} alt="" width={40} height={40} className="bg-media" />
                    <span className="sr-only">{option.label}</span>
                  </>
                ) : (
                  option.label
                )}
              </Label>
            ))}
          </div>
        );
      }
      return field.options.map((option) => (
        <Label key={option.value} className="flex min-h-11 items-center gap-3 py-1 text-sm">
          <Radio value={option.value} className="shrink-0" {...registration} />
          <span>
            {option.label}
            {option.description && (
              <Text size="xs" tone="muted" className="block font-normal">
                {option.description}
              </Text>
            )}
          </span>
        </Label>
      ));
    case "checkbox":
      return <Checkbox className="shrink-0" {...control} />;
    default:
      return <Input {...field.inputProps} type={field.type} {...control} />;
  }
}
