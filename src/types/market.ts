// coding-standard: maintained
/** An enabled country, how its companies are identified and the address fields it uses. A missing field is not shown. */
export type Market = {
  country: string;
  name: string;
  /** What companies of the country buy and sell in, such as "EUR". */
  currency: string;
  dialCode: string;
  /** Name of the number on the registration document of a company. */
  registrationLabel: string;
  taxIdLabel: string;
  region?: { label: string; required: boolean };
  postalCode?: {
    label: string;
    required: boolean;
    pattern: string;
    example: string;
  };
};
