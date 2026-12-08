// coding-standard: maintained
import "server-only";
import { ApiClientError } from "@/lib/api-client";
import type { FormResult } from "@/types/form";

/**
 * A failed API call as the result of a Server Action. `fields` maps the backend's field names to the
 * form's, so their messages show below the fields; any other message becomes the notification.
 */
export function apiFailure<Field extends string = never>(
  error: unknown,
  fields: Partial<Record<string, Field>> = {},
): FormResult<Record<Field, unknown>> {
  if (!(error instanceof ApiClientError)) return { error: "Something went wrong. Try again." };

  const fieldErrors: Partial<Record<Field, string[]>> = {};
  Object.entries(error.fieldErrors).forEach(([apiField, messages]) => {
    const field = fields[apiField];
    if (field) fieldErrors[field] = messages;
  });
  return Object.keys(fieldErrors).length ? { fieldErrors } : { error: error.message };
}
