// coding-standard: maintained
import "server-only";
import units from "@/data/units.json";

/** Units of measure buyers can ask for. Placeholder until the API exists. */
export async function getUnits(): Promise<string[]> {
  return units;
}
