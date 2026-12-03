// coding-standard: maintained
import { z } from "zod";
import { destinationCountry } from "@/lib/schemas/fields";
import type { Market } from "@/types/market";

export const createDestinationSchema = (markets: Market[]) =>
  z.object({ country: destinationCountry(markets) });

export type DestinationDetails = z.infer<ReturnType<typeof createDestinationSchema>>;
