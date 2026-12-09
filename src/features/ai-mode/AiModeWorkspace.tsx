// coding-standard: maintained
"use client";

import type { ReactNode } from "react";
import { Modal } from "@/components/common";
import { useAiModeAction } from "@/hooks/use-ai-mode";
import { siteData } from "@/lib/site";
import type { AiModeData } from "@/types/aiMode";
import AiModeSidebar from "./AiModeSidebar";
import AiModeStart from "./AiModeStart";

type AiModeWorkspaceProps = {
  data: AiModeData;
  /** Sign-in form shown when a visitor who is not signed in uses AI Mode. */
  signIn: ReactNode;
};

/** AI Mode: anyone can write and pick example tasks; an action asks a visitor to sign in first. */
export default function AiModeWorkspace({ data, signIn }: AiModeWorkspaceProps) {
  const { act, signInOpen, setSignInOpen } = useAiModeAction();

  return (
    <div className="flex min-h-0 flex-1">
      <AiModeSidebar text={data.sidebar} onAction={act} />
      <AiModeStart data={data} onAction={act} />
      <Modal
        open={signInOpen}
        onOpenChange={setSignInOpen}
        title={siteData.signInPrompt.title}
        description={siteData.signInPrompt.description}
      >
        {signIn}
      </Modal>
    </div>
  );
}
