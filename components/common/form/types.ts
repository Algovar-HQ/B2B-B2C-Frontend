// coding-standard: maintained
import type { ComponentProps, ReactNode } from "react";
import type { DefaultValues, FieldValues, Path, UseFormReturn } from "react-hook-form";
import type { ZodType } from "zod";
import type { FormResult } from "@/types/form";

export type FieldOption = {
  value: string;
  label: string;
  /** Second line, shown by `radio` only. */
  description?: string;
};

export type CustomFieldProps = {
  id: string;
  value: unknown;
  onChange: (value: unknown) => void;
  onBlur: () => void;
  "aria-invalid": boolean;
  "aria-describedby": string;
};

type BaseField<Values extends FieldValues> = {
  /** A key of the Zod schema. */
  name: Path<Values>;
  label: string;
  /** Hint below the control. The error replaces it. */
  description?: string;
  /** Overrides the `*` mark, which normally comes from the schema. */
  required?: boolean;
  /** Takes the whole row in a two-column section. */
  fullWidth?: boolean;
  /** Shows the field only while this returns true. A hidden field keeps its value. */
  showWhen?: (values: Values) => boolean;
  /** Runs after the value changed, for example to reset a dependent field. */
  onChange?: (form: UseFormReturn<Values>) => void;
};

export type FieldConfig<Values extends FieldValues> = BaseField<Values> &
  (
    | {
        type: "text" | "email" | "tel" | "password" | "date";
        inputProps?: ComponentProps<"input">;
      }
    | { type: "textarea"; inputProps?: ComponentProps<"textarea"> }
    | {
        type: "select";
        options: FieldOption[];
        /** Empty first option. Without it the first real option is preselected. */
        placeholder?: string;
        inputProps?: ComponentProps<"select">;
      }
    | {
        type: "radio";
        options: FieldOption[];
        /** Shows short options side by side as boxes, such as sizes. */
        boxes?: boolean;
      }
    | { type: "checkbox" }
    | { type: "custom"; render: (props: CustomFieldProps) => ReactNode }
  );

export type FormSection<Values extends FieldValues> = {
  title?: string;
  /** Fields per row from the `sm` breakpoint. Default 1. */
  columns?: 1 | 2;
  fields: FieldConfig<Values>[];
};

export type FormProps<Values extends FieldValues> = {
  schema: ZodType<Values, Values>;
  /** Give every field a value: "" for text, false for a checkbox. */
  defaultValues: DefaultValues<Values>;
  /** Server Action that validates again and returns a `FormResult`. */
  action: (values: Values) => Promise<FormResult<Values>>;
  sections: FormSection<Values>[];
  submitLabel: string;
  /** For a form that cannot be used now, such as a product that is out of stock. */
  submitDisabled?: boolean;
  /** Layout of the area with the message and the button. */
  footerClassName?: string;
  /** Leave both out when the action never ends with a message, such as a redirect. */
  successTitle?: string;
  successText?: ReactNode;
};
