// coding-standard: maintained
"use client";

import Image from "next/image";
import { Paragraph, Title } from "@/components/ui";
import { useRotation } from "@/hooks/use-rotation";
import type { AiModeIntroData } from "@/types/aiMode";
import { aiModeIcons } from "./icons";

const WORD_SECONDS = 2.5;
/** Pixels between the middles of two cards next to each other. */
const CARD_STEP = 250;

type IntroHeroProps = Pick<AiModeIntroData, "lead" | "words" | "rest" | "features">;

/** Opening: one word of the large line changes in turn, and the card of that task comes to the middle of a fan. */
export default function IntroHero({ lead, words, rest, features }: IntroHeroProps) {
  const [active] = useRotation(words.length, WORD_SECONDS);

  return (
    <section className="relative overflow-hidden px-6 pt-10 pb-32 text-center">
      <Title level={1} className="font-medium">
        <span className="block text-intro-lead">{lead}</span>
        <span className="block text-intro-strong font-black">
          <span key={active} className="inline-block italic text-ai-intro-accent animate-in fade-in slide-in-from-bottom-4">
            {words[active]}
          </span>{" "}
          {rest}
        </span>
      </Title>
      <div className="relative mx-auto mt-10 h-72 max-w-300">
        <div aria-hidden="true" className="absolute inset-x-1/4 -bottom-16 h-32 rounded-full bg-(image:--surface-search) opacity-30 blur-3xl" />
        <ul>
          {features.map(({ icon, title, caption, image }, index) => {
            const Icon = aiModeIcons[icon];
            const offset = (index - active + features.length) % features.length;
            const place = offset > features.length / 2 ? offset - features.length : offset;
            return (
              <li
                key={title}
                aria-current={place === 0}
                className="absolute top-0 left-1/2 w-82 rounded-menu-media bg-surface p-4 text-left shadow-popup transition-transform duration-slide ease-standard"
                style={{
                  transform: `translateX(calc(-50% + ${place * CARD_STEP}px)) scale(${1 - Math.abs(place) * 0.08})`,
                  zIndex: features.length - Math.abs(place),
                }}
              >
                <Title level={3} as="p" className="flex items-center gap-2 font-semibold">
                  <Icon aria-hidden="true" className="size-6 text-cta" />
                  {title}
                </Title>
                <span className="relative mt-3 block h-40 overflow-hidden rounded-xl bg-muted">
                  <Image src={image} alt="" fill sizes="300px" className="object-contain p-4" />
                </span>
                <Paragraph size="xs" tone="muted" className="mt-2 truncate">{caption}</Paragraph>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
