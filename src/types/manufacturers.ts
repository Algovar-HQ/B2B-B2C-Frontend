// coding-standard: maintained
import type manufacturers from "@/data/manufacturers.json";
import type { WelcomeData } from "@/types/homepage";

/** Text of the manufacturers page, from `src/data/manufacturers.json`. */
export type ManufacturersData = Omit<typeof manufacturers, "welcome"> & { welcome: WelcomeData };
