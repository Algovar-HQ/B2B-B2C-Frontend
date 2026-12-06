// coding-standard: maintained
import { Paragraph, Title } from "@/components/ui";

type IntroHeadingProps = { eyebrow?: string; title: string; emphasis?: string };

/** Centered title of a section on the page about AI Mode, with a small line above and a bold end. */
export default function IntroHeading({ eyebrow, title, emphasis }: IntroHeadingProps) {
  return (
    <div className="text-center">
      {eyebrow && <Paragraph size="xs" tone="muted" className="tracking-widest uppercase">{eyebrow}</Paragraph>}
      <Title level={2} className="mt-3 font-medium">
        <span className="text-intro-section">
          {title} {emphasis && <em className="font-black">{emphasis}</em>}
        </span>
      </Title>
    </div>
  );
}
