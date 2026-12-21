import { Paragraph } from "@/components/ui";
import ShowcaseSection from "./ShowcaseSection";

const colorTokens = [
  { name: "bg-background", label: "Background", swatch: "bg-background border border-border" },
  { name: "bg-surface", label: "Surface", swatch: "bg-surface border border-border" },
  { name: "bg-surface-muted", label: "Surface muted", swatch: "bg-surface-muted border border-border" },
  { name: "bg-surface-inverse", label: "Inverse neutral", swatch: "bg-surface-inverse" },
  { name: "bg-primary", label: "Primary (#0068E1)", swatch: "bg-primary" },
  { name: "bg-primary-hover", label: "Primary hover", swatch: "bg-primary-hover" },
  { name: "bg-primary-subtle", label: "Primary subtle", swatch: "bg-primary-subtle border border-border" },
  { name: "bg-secondary", label: "Secondary", swatch: "bg-secondary border border-border" },
  { name: "bg-accent-solid", label: "Accent (#DC2626)", swatch: "bg-accent-solid" },
  { name: "bg-accent", label: "Accent subtle", swatch: "bg-accent border border-border" },
  { name: "bg-destructive", label: "Destructive", swatch: "bg-destructive" },
  { name: "bg-backdrop", label: "Overlay scrim", swatch: "bg-backdrop border border-border" },
];

const textAndBorderTokens = [
  { label: "text-foreground", sample: "Primary body & heading copy", cls: "text-foreground" },
  { label: "text-muted-foreground", sample: "Supporting metadata & helper copy", cls: "text-muted-foreground" },
  { label: "text-primary-text", sample: "Accessible primary link (7.24:1 AAA)", cls: "font-medium text-primary-text" },
  { label: "text-accent-foreground", sample: "Sale price & validation alert text", cls: "font-medium text-accent-foreground" },
];

const radiusTokens = [
  { label: "rounded-xs (2px)", cls: "rounded-xs" },
  { label: "rounded-sm (3px)", cls: "rounded-sm" },
  { label: "rounded-control (4px)", cls: "rounded-control" },
  { label: "rounded-surface (6px)", cls: "rounded-surface" },
  { label: "rounded-xl (8px max)", cls: "rounded-xl" },
];

export default function TokensShowcase() {
  return (
    <ShowcaseSection
      id="tokens"
      title="Color, radius, surface and shadow tokens"
      description="Live tokens from src/styles/tokens.css — constrained to 3 color families and 8px maximum radius."
    >
      <div className="space-y-2">
        <Paragraph size="xs" tone="muted" strong>
          3-color palette &amp; semantic surfaces
        </Paragraph>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {colorTokens.map((item) => (
            <div key={item.name} className="space-y-1.5">
              <div className={`h-10 w-full rounded-control ${item.swatch}`} />
              <Paragraph size="xs" strong>{item.label}</Paragraph>
              <Paragraph size="xs" tone="muted" className="font-mono">{item.name}</Paragraph>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Paragraph size="xs" tone="muted" strong>
          Semantic text &amp; border hierarchy
        </Paragraph>
        <div className="grid gap-3 sm:grid-cols-2">
          {textAndBorderTokens.map((item) => (
            <div
              key={item.label}
              className="rounded-control border border-border bg-surface p-3"
            >
              <Paragraph className={item.cls}>{item.sample}</Paragraph>
              <Paragraph size="xs" tone="subtle" className="mt-1 font-mono">{item.label}</Paragraph>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Paragraph size="xs" tone="muted" strong>
          Signature section surfaces (buttons stay solid)
        </Paragraph>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="hero-gradient rounded-surface border border-border p-4">
            <Paragraph strong>.hero-gradient</Paragraph>
            <Paragraph size="xs" tone="muted" className="mt-1">
              Discovery hero background wash from --surface-hero.
            </Paragraph>
          </div>
          <div className="promo-gradient rounded-surface p-4 text-promo-foreground">
            <Paragraph strong>.promo-gradient</Paragraph>
            <Paragraph size="xs" className="mt-1 opacity-90">
              Top announcement banner using --surface-promo &amp; --promo-foreground.
            </Paragraph>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Paragraph size="xs" tone="muted" strong>
          Radius scale (tight geometry, 8px max)
        </Paragraph>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {radiusTokens.map((radius) => (
            <div
              key={radius.label}
              className={`flex min-h-14 items-center justify-center border border-border-strong bg-surface-muted px-2 py-2 text-center font-mono text-xs text-foreground ${radius.cls}`}
            >
              {radius.label}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Paragraph size="xs" tone="muted" strong>
          Controlled elevation
        </Paragraph>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-surface border border-border bg-surface p-4 text-xs shadow-surface">
            <Paragraph size="xs" strong>shadow-surface</Paragraph>
            <Paragraph size="xs" tone="muted" className="mt-1">Used for cards and panels.</Paragraph>
          </div>
          <div className="rounded-surface border border-border bg-surface p-4 text-xs shadow-overlay">
            <Paragraph size="xs" strong>shadow-overlay</Paragraph>
            <Paragraph size="xs" tone="muted" className="mt-1">Used for popovers, drawers, and dialogs.</Paragraph>
          </div>
        </div>
      </div>
    </ShowcaseSection>
  );
}
