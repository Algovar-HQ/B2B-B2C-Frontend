// coding-standard: maintained
import type { Metadata } from "next";
import { AiModeWorkspace } from "@/features/ai-mode";
import { SignInPrompt } from "@/features/auth";
import { getAiMode } from "@/services/aiMode";

export const metadata: Metadata = { title: "AI Mode", robots: { index: false } };

export default async function AiModePage() {
  return <AiModeWorkspace data={await getAiMode()} signIn={<SignInPrompt />} />;
}
