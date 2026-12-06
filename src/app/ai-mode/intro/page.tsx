// coding-standard: maintained
import type { Metadata } from "next";
import { AiModeIntro } from "@/features/ai-mode";
import { SignInPrompt } from "@/features/auth";
import { getAiMode, getAiModeIntro } from "@/services/aiMode";

export const metadata: Metadata = { title: "AI Mode" };

export default async function AiModeIntroPage() {
  const [intro, { box }] = await Promise.all([getAiModeIntro(), getAiMode()]);
  return <AiModeIntro data={intro} box={box} signIn={<SignInPrompt />} />;
}
