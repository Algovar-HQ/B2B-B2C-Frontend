// coding-standard: maintained
import "server-only";
import manufacturers from "@/data/manufacturers.json";
import type { ManufacturersData } from "@/types/manufacturers";

/** Text of the manufacturers page. Placeholder until the API exists. */
export async function getManufacturersPage(): Promise<ManufacturersData> {
  return manufacturers as ManufacturersData;
}
