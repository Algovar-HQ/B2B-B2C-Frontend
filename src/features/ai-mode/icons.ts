// coding-standard: maintained
import { ChartLine, ClipboardCheck, MessagesSquare, PackageSearch, PencilRuler, Truck, type LucideIcon } from "lucide-react";
import type { AiModeIcon } from "@/types/aiMode";

/** Icon of each kind of task, in the workspace and on the page about AI Mode. */
export const aiModeIcons = {
  design: PencilRuler,
  trends: ChartLine,
  vetting: ClipboardCheck,
  negotiation: MessagesSquare,
  sourcing: PackageSearch,
  logistics: Truck,
} satisfies Record<AiModeIcon, LucideIcon>;
