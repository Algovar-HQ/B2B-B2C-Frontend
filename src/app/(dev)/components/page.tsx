// coding-standard: maintained
import type { Metadata } from "next";
import {
  ActionsShowcase,
  DataShowcase,
  EcommerceShowcase,
  FeedbackShowcase,
  FormShowcase,
  LayoutAndControlShowcase,
  MediaShowcase,
  OverlayShowcase,
  PatternsShowcase,
  SchemaFormShowcase,
  TokensShowcase,
  TypographyShowcase,
} from "@/components/showcase";
import { Paragraph, TextLink, Title } from "@/components/ui";

export const metadata: Metadata = { title: "Design system" };

const anchors = [
  { id: "tokens", label: "Tokens" },
  { id: "layout", label: "Containers & Guide" },
  { id: "ecommerce", label: "Ecommerce" },
  { id: "actions", label: "Actions" },
  { id: "patterns", label: "Patterns & States" },
  { id: "overlays", label: "Dialogs and menus" },
  { id: "forms", label: "Forms" },
  { id: "schema-form", label: "Schema-driven form" },
  { id: "data", label: "Data" },
  { id: "typography", label: "Typography" },
  { id: "media", label: "Media" },
  { id: "feedback", label: "Feedback" },
];

export default function ComponentsPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <Title level={1}>
          Design system &amp; component reference
        </Title>
        <Paragraph tone="muted" className="max-w-prose">
          Every token, button variant, state, and ecommerce card in this system
          renders from{" "}
          <code className="rounded-xs bg-muted px-1 font-mono">
            src/styles/tokens.css
          </code>
          . Toggle light and dark themes from the header to inspect contrast.
        </Paragraph>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {anchors.map((anchor) => (
            <TextLink key={anchor.id} href={`#${anchor.id}`}>
              {anchor.label}
            </TextLink>
          ))}
        </nav>
      </div>

      <TokensShowcase />
      <LayoutAndControlShowcase />
      <EcommerceShowcase />
      <ActionsShowcase />
      <PatternsShowcase />
      <OverlayShowcase />
      <FormShowcase />
      <SchemaFormShowcase />
      <DataShowcase />
      <TypographyShowcase />
      <MediaShowcase />
      <FeedbackShowcase />
    </div>
  );
}
