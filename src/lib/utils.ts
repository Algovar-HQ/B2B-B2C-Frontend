// coding-standard: maintained
export { cn } from "cn"

/**
 * Returns `value` when it really is an array / object, otherwise `[]` / `{}`. Guards the top level
 * of API data only. It does not clean HTML and does not validate fields (use Zod for input).
 *
 * @example
 * const products = sanitize(response?.data, "array");
 * const theme = sanitize(account?.settings).theme ?? "light";
 */
export function sanitize<Item>(value: readonly Item[] | null | undefined, type: "array"): Item[];
export function sanitize<Value extends object>(value: Value | null | undefined, type?: "object"): Partial<Value>;
export function sanitize(value: unknown, type: "array" | "object" = "object") {
  if (type === "array") return Array.isArray(value) ? value : [];
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : {};
}
