// coding-standard: maintained
/** Kind of task, which picks its icon. */
export type AiModeIcon = "design" | "trends" | "vetting" | "negotiation" | "sourcing" | "logistics";

/** An example task: its text goes into the prompt box, with the picture when it has one. */
export type AiModePrompt = { text: string; image?: string };

export type AiModeCategory = {
  label: string;
  /** Key of the icon in front of the label; the first category has none. */
  icon?: AiModeIcon;
  prompts?: AiModePrompt[];
  /** Picture cards instead of a list of prompts. */
  cards?: { title: string; image: string; prompt: string }[];
};

export type AiModeData = {
  promo: string;
  title: string;
  placeholder: string;
  disclaimer: string;
  sidebar: { title: string; newChat: string; history: string; settings: string; close: string; open: string };
  box: { attach: string; mode: string; modeLabel: string; send: string; removeImage: string };
  examples: { label: string; more: string };
  categories: AiModeCategory[];
};

type IntroText = { title: string; text: string };

/** Page that presents AI Mode. */
export type AiModeIntroData = {
  getStarted: string;
  lead: string;
  /** Change in turn in the large line, together with the card at the same place in `features`. */
  words: string[];
  rest: string;
  features: { icon: AiModeIcon; title: string; caption: string; image: string }[];
  /** Change in turn in the ask that stays at the bottom of the window. */
  prompts: string[];
  send: string;
  flow: { eyebrow: string; title: string; emphasis: string; name: string; tagline: string; image: string; steps: IntroText[] };
  steps: { eyebrow: string; title: string; items: (IntroText & { icon: AiModeIcon; prompt: string; image: string })[] };
  videos: { title: string; items: (IntroText & { label: string; image: string })[] };
  cta: { title: string; emphasis: string; placeholder: string };
};
