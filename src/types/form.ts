// coding-standard: maintained
/** What a Server Action returns. Success has neither `fieldErrors` nor `error`. */
export type FormResult<Values = Record<string, unknown>> = {
  fieldErrors?: Partial<Record<keyof Values, string[]>>;
  /** Shown as an error notification. */
  error?: string;
  /** Shown as a success notification. Leave out when the page already shows the result. */
  message?: string;
  /** Link in the success notification. */
  link?: { href: string; label: string };
};
