// coding-standard: maintained
import {
  getCountryCallingCode,
  isSupportedCountry,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";
import countries from "@/data/countries.json";

export type PhoneCountry = {
  code: CountryCode;
  name: string;
  callingCode: string;
};

function toPhoneCountries(entries: { country: string; name: string }[]): PhoneCountry[] {
  return entries.flatMap(({ country, name }) => {
    if (!isSupportedCountry(country)) return [];
    return [{ code: country, name, callingCode: getCountryCallingCode(country) }];
  });
}

const suggestedCountries = toPhoneCountries(countries.suggested);
const otherCountries = toPhoneCountries(countries.others);

/** Country groups for the phone dial-code selector, matching `countries.json` order. */
export const PHONE_COUNTRY_GROUPS: { label: string; options: PhoneCountry[] }[] = [
  { label: "Suggested", options: suggestedCountries },
  { label: "All countries", options: otherCountries },
];

export const DEFAULT_PHONE_COUNTRY: CountryCode = "US";

/** Extracts the country and calling code from a stored international phone string, if possible. */
export function detectPhoneCountry(value: string): CountryCode | undefined {
  if (!value.trim().startsWith("+")) return undefined;
  return parsePhoneNumberFromString(value)?.country;
}
