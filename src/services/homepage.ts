import homepage from "@/data/homepage.json";
import type { HomepageData } from "@/types";

/**
 * Returns static storefront homepage content.
 * Replace with an async API call + `"use cache"` when connecting a backend.
 */
export function getHomepageData(): HomepageData {
  return homepage;
}
