// coding-standard: maintained
import { Paragraph, Text, TextLink, Title } from "@/components/ui/typography";
import ShowcaseSection from "./ShowcaseSection";

export default function TypographyShowcase() {
  return (
    <ShowcaseSection
      id="typography"
      title="Typography"
      description="Title, Paragraph, Text and TextLink. Never write a raw heading or paragraph."
    >
      <div className="space-y-3">
        <Title level={1} as="h3">Level 1: page</Title>
        <Title level={2} as="h3">Level 2: section of a page</Title>
        <Title level={3}>Level 3: card, dialog, form section</Title>
        <Title level={4} as="h3">Level 4: panel</Title>
        <Title level={5} as="h3">Level 5: small list</Title>
      </div>

      <hr className="border-border" />

      <div className="max-w-prose space-y-2">
        <Paragraph>
          Paragraph with <Text strong>strong</Text>, <Text tone="muted">muted</Text>,{" "}
          <Text tone="subtle">subtle</Text>, <Text tone="accent">accent</Text> and{" "}
          <Text tone="primary">primary</Text> text, and a <TextLink href="#typography">link</TextLink>.
        </Paragraph>
        <Paragraph size="xs" tone="muted">
          Small paragraph for details and hints.
        </Paragraph>
        <Paragraph>
          <Text className="font-mono">SKU-240-GSM</Text> in the mono font, for prices, SKUs and codes.
        </Paragraph>
      </div>
    </ShowcaseSection>
  );
}
