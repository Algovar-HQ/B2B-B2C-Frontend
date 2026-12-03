// coding-standard: maintained
export type Review = {
  buyer: string;
  country: string;
  rating: number;
  /** ISO date. */
  date: string;
  /** What was bought, such as "Black, L". Empty when the product has no options. */
  options: string;
  text: string;
};
