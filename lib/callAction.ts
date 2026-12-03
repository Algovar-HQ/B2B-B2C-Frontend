// coding-standard: maintained
import type { FormResult } from "@/types/form";

/** A write that the server refused. The message is empty when only fields are wrong. */
export class ActionError extends Error {
  readonly fieldErrors: NonNullable<FormResult["fieldErrors"]>;

  constructor({ error, fieldErrors = {} }: FormResult) {
    super(error);
    this.fieldErrors = fieldErrors;
  }
}

/**
 * Makes a Server Action the `mutationFn` of a hook: a returned error becomes a failed mutation.
 * Actions return errors because Next.js hides the text of thrown ones in production.
 */
export function callAction<Input>(action: (input: Input) => Promise<FormResult>) {
  return async (input: Input) => {
    const result = await action(input);
    if (result.error || result.fieldErrors) throw new ActionError(result);
    return result;
  };
}
