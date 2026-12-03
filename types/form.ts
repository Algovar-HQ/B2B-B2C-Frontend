// coding-standard: maintained
/** What a form's Server Action returns. An empty object means success. */
export type FormResult<Values> = {
  fieldErrors?: Partial<Record<keyof Values, string[]>>;
  error?: string;
};
