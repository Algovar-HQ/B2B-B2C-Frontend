// coding-standard: maintained
"use client";

import { Plus, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button, Paragraph, Title } from "@/components/ui";
import type { AiModeIntroData } from "@/types/aiMode";
import IntroHeading from "./IntroHeading";

/** Why AI Mode: an orange panel with a picture, and the three stages of buying that open one at a time. */
export default function IntroFlow({ flow }: { flow: AiModeIntroData["flow"] }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="px-6 py-24">
      <IntroHeading eyebrow={flow.eyebrow} title={flow.title} emphasis={flow.emphasis} />
      <div className="relative mx-auto mt-12 flex min-h-140 max-w-300 flex-col gap-6 overflow-hidden rounded-prompt bg-(image:--surface-search) p-6 lg:flex-row lg:p-10">
        <div className="relative min-h-80 flex-1">
          <Image src={flow.image} alt="" fill sizes="700px" className="object-contain" />
        </div>
        <ul className="flex w-full shrink-0 flex-col gap-3 self-start lg:w-80">
          {flow.steps.map(({ title, text }, index) => (
            <li key={title} className="rounded-menu-media bg-surface p-4">
              <Button
                variant="ghost"
                aria-expanded={index === open}
                onClick={() => setOpen(index)}
                className="h-auto min-h-0 w-full justify-start gap-3 p-0 text-base font-medium hover:bg-transparent"
              >
                <span className="flex size-6 items-center justify-center rounded-full bg-muted">
                  {index === open ? <X aria-hidden="true" className="size-3.5" /> : <Plus aria-hidden="true" className="size-3.5" />}
                </span>
                {title}
              </Button>
              {index === open && <Paragraph tone="muted" className="mt-2 pl-9">{text}</Paragraph>}
            </li>
          ))}
        </ul>
        <div className="text-left text-primary-foreground lg:absolute lg:bottom-8 lg:left-10">
          <Title level={3} as="p" className="font-bold text-primary-foreground">{flow.name}</Title>
          <Paragraph className="mt-1 text-primary-foreground/80">{flow.tagline}</Paragraph>
        </div>
      </div>
    </section>
  );
}
