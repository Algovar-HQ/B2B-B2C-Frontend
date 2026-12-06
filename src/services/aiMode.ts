// coding-standard: maintained
import "server-only";
import intro from "@/data/ai-mode-intro.json";
import aiMode from "@/data/ai-mode.json";
import type { AiModeData, AiModeIntroData } from "@/types/aiMode";

/** Text and example tasks of the AI Mode workspace. Placeholder until the API exists. */
export async function getAiMode(): Promise<AiModeData> {
  return aiMode as AiModeData;
}

/** Content of the page that presents AI Mode. */
export async function getAiModeIntro(): Promise<AiModeIntroData> {
  return intro as AiModeIntroData;
}
