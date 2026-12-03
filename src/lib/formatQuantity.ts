// coding-standard: maintained
/** "1 piece", "10 pieces". */
export function formatQuantity(quantity: number, unit: string) {
  return `${quantity} ${unit}${quantity === 1 ? "" : "s"}`;
}
