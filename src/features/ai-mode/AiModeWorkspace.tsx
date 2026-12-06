// coding-standard: maintained
"use client";

import { useState, type ReactNode } from "react";
import { Modal } from "@/components/common";
import { siteData } from "@/lib/site";
import type { AiModeData } from "@/types/aiMode";
import AiModeSidebar from "./AiModeSidebar";
import AiModeStart from "./AiModeStart";

type AiModeWorkspaceProps = {
  data: AiModeData;
  /** Sign-in form shown when a visitor who is not signed in uses AI Mode. */
  signIn: ReactNode;
};

/** AI Mode for visitors: they can write and pick example tasks, and every action asks them to sign in first. */
export default function AiModeWorkspace({ data, signIn }: AiModeWorkspaceProps) {
  const [signInOpen, setSignInOpen] = useState(false);
  const askToSignIn = () => setSignInOpen(true);

  return (
    <div className="flex min-h-0 flex-1">
      <AiModeSidebar text={data.sidebar} onAction={askToSignIn} />
      <AiModeStart data={data} onAction={askToSignIn} />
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
