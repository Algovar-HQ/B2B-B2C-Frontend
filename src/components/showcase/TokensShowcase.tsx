import ShowcaseSection from "./ShowcaseSection";

const colorTokens = [
  { name: "bg-background", label: "Background", swatch: "bg-background border border-border" },
  { name: "bg-surface", label: "Surface", swatch: "bg-surface border border-border" },
  { name: "bg-surface-muted", label: "Surface muted", swatch: "bg-surface-muted border border-border" },
  { name: "bg-surface-inverse", label: "Inverse neutral", swatch: "bg-surface-inverse" },
  { name: "bg-primary", label: "Primary (#FA6400)", swatch: "bg-primary" },
  { name: "bg-primary-hover", label: "Primary hover", swatch: "bg-primary-hover" },
  { name: "bg-primary-subtle", label: "Primary subtle", swatch: "bg-primary-subtle border border-border" },
  { name: "bg-secondary", label: "Secondary", swatch: "bg-secondary border border-border" },
  { name: "bg-accent-solid", label: "Accent (#FF2D0D)", swatch: "bg-accent-solid" },
  { name: "bg-accent", label: "Accent subtle", swatch: "bg-accent border border-border" },
  { name: "bg-destructive", label: "Destructive", swatch: "bg-destructive" },
  { name: "bg-backdrop", label: "Overlay scrim", swatch: "bg-backdrop border border-border" },
];

const textAndBorderTokens = [
  { label: "text-foreground", sample: "Primary body & heading copy", cls: "text-foreground" },
  { label: "text-muted-foreground", sample: "Supporting metadata & helper copy", cls: "text-muted-foreground" },
  { label: "text-primary-text", sample: "Accessible orange link (4.65:1 AA)", cls: "font-medium text-primary-text" },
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
        <p className="text-xs font-semibold text-muted-foreground">
          3-color palette &amp; semantic surfaces
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {colorTokens.map((item) => (
            <div key={item.name} className="space-y-1.5">
              <div className={`h-10 w-full rounded-control ${item.swatch}`} />
              <p className="text-xs font-medium text-foreground">{item.label}</p>
              <p className="font-mono text-xs text-muted-foreground">{item.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-muted-foreground">
          Semantic text &amp; border hierarchy
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {textAndBorderTokens.map((item) => (
            <div
              key={item.label}
              className="rounded-control border border-border bg-surface p-3"
            >
              <p className={`text-sm ${item.cls}`}>{item.sample}</p>
              <p className="mt-1 font-mono text-xs text-subtle">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-muted-foreground">
          Signature section surfaces (buttons stay solid)
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="hero-gradient rounded-surface border border-border p-4">
            <p className="text-sm font-semibold text-foreground">.hero-gradient</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Discovery hero background wash from --surface-hero.
            </p>
          </div>
          <div className="promo-gradient rounded-surface p-4 text-promo-foreground">
            <p className="text-sm font-semibold">.promo-gradient</p>
            <p className="mt-1 text-xs opacity-90">
              Top announcement banner using --surface-promo &amp; --promo-foreground.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-muted-foreground">
          Radius scale (tight geometry, 8px max)
        </p>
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
        <p className="text-xs font-semibold text-muted-foreground">
          Controlled elevation
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-surface border border-border bg-surface p-4 text-xs shadow-surface">
            <p className="font-semibold text-foreground">shadow-surface</p>
            <p className="mt-1 text-muted-foreground">Used for cards and panels.</p>
          </div>
          <div className="rounded-surface border border-border bg-surface p-4 text-xs shadow-overlay">
            <p className="font-semibold text-foreground">shadow-overlay</p>
            <p className="mt-1 text-muted-foreground">Used for popovers, drawers, and dialogs.</p>
          </div>
        </div>
      </div>
    </ShowcaseSection>
  );
}
