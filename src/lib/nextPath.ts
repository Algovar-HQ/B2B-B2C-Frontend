// coding-standard: maintained
/** A `?next=` value, only when it is a path of this site: never send someone to another one after sign-in. */
export function nextPath(value: string | null | undefined) {
  return value?.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\") ? value : undefined;
}
