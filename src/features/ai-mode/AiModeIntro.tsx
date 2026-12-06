// coding-standard: maintained
"use client";

import { Sparkles } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { Modal } from "@/components/common";
import { Title } from "@/components/ui";
import { siteData } from "@/lib/site";
import type { AiModeData, AiModeIntroData, AiModePrompt } from "@/types/aiMode";
import IntroFlow from "./IntroFlow";
import IntroHero from "./IntroHero";
import IntroPromptPill from "./IntroPromptPill";
import IntroSteps from "./IntroSteps";
import IntroVideos from "./IntroVideos";
import PromptBox from "./PromptBox";

type AiModeIntroProps = {
  data: AiModeIntroData;
  /** Names of the buttons of the ask, shared with the workspace. */
  box: AiModeData["box"];
  /** Sign-in form shown when a visitor who is not signed in sends an ask. */
  signIn: ReactNode;
};

/** Page that presents AI Mode; every ask on it asks the visitor to sign in first, as the workspace does. */
export default function AiModeIntro({ data, box, signIn }: AiModeIntroProps) {
  const [signInOpen, setSignInOpen] = useState(false);
  const [prompt, setPrompt] = useState<AiModePrompt>({ text: "" });
  const field = useRef<HTMLTextAreaElement>(null);
  const askToSignIn = () => setSignInOpen(true);

  return (
    <>
      <IntroHero lead={data.lead} words={data.words} rest={data.rest} features={data.features} />
      <IntroFlow flow={data.flow} />
      <IntroSteps steps={data.steps} send={data.send} />
      <IntroVideos videos={data.videos} />
      <section className="rounded-t-prompt bg-(image:--surface-search) px-6 pt-24 pb-40">
        <Title level={2} className="flex items-center justify-center gap-3 font-medium text-primary-foreground">
          <Sparkles aria-hidden="true" className="size-12 fill-current" />
          <span className="text-intro-section">
            {data.cta.title} <em className="font-black">{data.cta.emphasis}</em>
          </span>
        </Title>
        <div className="mx-auto max-w-180">
          <PromptBox
            ref={field}
            prompt={prompt}
            onChange={setPrompt}
            placeholder={data.cta.placeholder}
            text={box}
            onAction={askToSignIn}
          />
        </div>
      </section>
      <IntroPromptPill prompts={data.prompts} send={data.send} onSend={askToSignIn} />
      <Modal
        open={signInOpen}
        onOpenChange={setSignInOpen}
        title={siteData.signInPrompt.title}
        description={siteData.signInPrompt.description}
      >
        {signIn}
      </Modal>
    </>
  );
}
