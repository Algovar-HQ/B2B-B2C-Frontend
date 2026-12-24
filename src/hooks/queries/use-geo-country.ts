// coding-standard: maintained
"use client";

import { useQuery } from "@tanstack/react-query";
import { isSupportedCountry, type CountryCode } from "libphonenumber-js";

const GEO_STORAGE_KEY = "geo_country";
const GEO_TIMEOUT_MS = 3000;

function readCachedCountry(): CountryCode | null {
  try {
    const cached = sessionStorage.getItem(GEO_STORAGE_KEY);
    return cached && isSupportedCountry(cached) ? cached : null;
  } catch {
    return null;
  }
}

function writeCachedCountry(code: CountryCode) {
  try {
    sessionStorage.setItem(GEO_STORAGE_KEY, code);
  } catch {
    // Ignore storage errors in private browsing or restricted contexts.
  }
}

async function fetchCountryCode(): Promise<CountryCode | null> {
  const cached = readCachedCountry();
  if (cached) return cached;

  const sources: { url: string; pick: (data: Record<string, unknown>) => unknown }[] = [
    {
      url: "https://ipwho.is/?fields=country_code,success",
      pick: (data) => (data.success ? data.country_code : undefined),
    },
    {
      url: "https://api.country.is/",
      pick: (data) => data.country,
    },
  ];

  for (const { url, pick } of sources) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(GEO_TIMEOUT_MS) });
      if (!response.ok) continue;
      const payload = (await response.json()) as Record<string, unknown>;
      const code = pick(payload);
      if (typeof code === "string" && isSupportedCountry(code)) {
        writeCachedCountry(code);
        return code;
      }
    } catch {
      // Try next source on timeout or network block.
    }
  }

  return null;
}

/** Detects the visitor's 2-letter country code from their IP address once per session. */
export function useGeoCountry() {
  return useQuery({
    queryKey: ["geo-country"],
    queryFn: fetchCountryCode,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
  });
}
