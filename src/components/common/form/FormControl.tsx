// coding-standard: maintained
"use client";

import Image from "next/image";
import { Controller, useFormContext, type FieldValues } from "react-hook-form";
import { Checkbox, Input, Label, Radio, Textarea } from "@/components/ui";
import PhoneInput from "../PhoneInput";
import Select from "../Select";
import CodeInput from "./CodeInput";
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
  const describe = {
    "aria-invalid": invalid,
    "aria-describedby": messageId,
    "aria-required": required || undefined,
  };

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
              onChange,
            })}
          </>
        )}
      />
    );
  }

  if (field.type === "select") {
    return (
      <Controller
        control={form.control}
        name={field.name}
        render={({ field: { ref, value, onChange, onBlur } }) => (
          <Select
            ref={ref}
            id={id}
            value={String(value ?? "")}
            onChange={onChange}
            onBlur={onBlur}
            placeholder={field.placeholder}
            options={[
              ...(field.placeholder ? [{ value: "", label: field.placeholder }] : []),
              ...field.options,
            ]}
            {...describe}
          />
        )}
      />
    );
  }

  if (field.type === "tel") {
    return (
      <Controller
        control={form.control}
        name={field.name}
        render={({ field: { ref, value, onChange, onBlur } }) => (
          <PhoneInput
            {...field.inputProps}
            ref={ref}
            id={id}
            value={String(value ?? "")}
            onChange={onChange}
            onBlur={onBlur}
            {...describe}
          />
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
            {...describe}
          />
        )}
      />
    );
  }

  const registration = form.register(field.name);
  const control = { ...registration, ...describe, id };

  switch (field.type) {
    case "textarea":
      return <Textarea {...field.inputProps} {...control} />;
    case "radio":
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
    case "checkbox":
      return <Checkbox className="shrink-0" {...control} />;
    case "code":
      return <CodeInput send={field.send} sendTo={field.sendTo} sent={field.sent} {...control} />;
    default:
      return <Input {...field.inputProps} type={field.type} {...control} />;
  }
}
