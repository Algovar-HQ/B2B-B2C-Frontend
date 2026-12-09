// coding-standard: maintained
import type { UseMutationResult } from "@tanstack/react-query";
import type { ComponentProps, ReactNode, RefCallback } from "react";
import type { DefaultValues, FieldValues, Path, UseFormReturn } from "react-hook-form";
import type { ZodType } from "zod";
import type { FormResult } from "@/types/form";

type FieldOption = {
  value: string;
  label: string;
  /** Shown instead of the text by a `radio`, for example for a color. */
  image?: string;
};

export type CustomFieldProps = {
  /** Puts the focus on the field when it is invalid. */
  ref: RefCallback<HTMLElement>;
  id: string;
  value: unknown;
  onChange: (value: unknown) => void;
  onBlur: () => void;
  "aria-invalid": boolean;
  "aria-describedby": string;
  "aria-required"?: true;
};

type BaseField<Values extends FieldValues> = {
  /** A key of the Zod schema. */
  name: Path<Values>;
  label: string;
  /** Label for screen readers only, where the placeholder or the panel title says what to enter. */
  hideLabel?: boolean;
  /** Hint below the control. The error replaces it. */
  description?: string;
  /** Overrides the `*` mark, which normally comes from the schema. */
  required?: boolean;
  /** Takes the whole row in a two-column section. */
  fullWidth?: boolean;
  /** Shows the field only while this returns true. A hidden field keeps its value. */
  showWhen?: (values: Values) => boolean;
  /** Runs after the value changed, by the user or by new `defaultValues`, for example to reset a dependent field. */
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
    /** Short options side by side as boxes, such as sizes. */
    | { type: "radio"; options: FieldOption[] }
    | { type: "checkbox" }
    /** The value is a `File`, or undefined: leave it out of `defaultValues`. */
    | { type: "file"; accept: string }
    /** A 6-digit code beside a button that sends it, then waits a minute before it sends again. */
    | {
        type: "code";
        /** Sends the code, such as the `mutateAsync` of a hook. */
        send: (values: Values) => Promise<unknown>;
        /** Fields the code goes to. They are checked before sending. */
        sendTo?: Path<Values>[];
        /** The code went out before the form opened, as after registering. */
        sent?: boolean;
      }
    | { type: "custom"; render: (props: CustomFieldProps) => ReactNode }
  );

export type FormSection<Values extends FieldValues> = {
  title?: string;
  /** Fields per row from the `sm` breakpoint. Default 1. */
  columns?: 1 | 2;
  fields: FieldConfig<Values>[];
};

/** `Result` is the answer of the mutation, when it holds more than a `FormResult`, such as the next step. */
export type FormProps<Values extends FieldValues, Result extends FormResult = FormResult> = {
  schema: ZodType<Values, Values>;
  /** Give every field a value: "" for text, false for a checkbox. */
  defaultValues: DefaultValues<NoInfer<Values>>;
  /** A hook from `hooks/`, such as `useSignIn()`. Its answer becomes the notification. */
  mutation: UseMutationResult<Result, Error, Values>;
  /** What else happens after success, such as closing a panel or going to another page. */
  onSuccess?: (answer: Result, values: Values) => void;
} & (
  | {
      sections: FormSection<Values>[];
      submitLabel: string;
      /** Submit button as wide as the form, for a narrow column. */
      wideSubmit?: boolean;
      /** `cta`: the rounded 36px button and the tight spacing of the header panels. */
      submitVariant?: "cta";
      children?: undefined;
    }
  /** Own layout, for fields and a submit button in different places. Render `FormFields` and the button in it. */
  | {
      children: ReactNode;
      sections?: undefined;
      submitLabel?: undefined;
      wideSubmit?: undefined;
      submitVariant?: undefined;
    }
);
