// coding-standard: maintained
import "server-only";
import homepage from "@/data/homepage.json";
import type { HomepageData } from "@/types/homepage";

/** Home page content. Placeholder until the API exists. */
export async function getHomepage(): Promise<HomepageData> {
  return homepage;
}
