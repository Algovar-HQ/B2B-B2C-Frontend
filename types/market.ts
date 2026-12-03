// coding-standard: maintained
/** A destination country and the address fields it uses. A missing field is not shown. */
export type Market = {
  country: string;
  name: string;
  region?: { label: string; required: boolean };
  postalCode?: {
    label: string;
    required: boolean;
    pattern: string;
    example: string;
  };
};
