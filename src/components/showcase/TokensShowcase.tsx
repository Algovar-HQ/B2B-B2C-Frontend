import ShowcaseSection from "./ShowcaseSection";

const colorTokens = [
  { name: "bg-background", label: "Background", swatch: "bg-background border border-border" },
  { name: "bg-surface-muted", label: "Surface muted", swatch: "bg-surface-muted border border-border" },
  { name: "bg-primary", label: "Primary (#FA6400)", swatch: "bg-primary" },
  { name: "bg-primary-hover", label: "Primary hover", swatch: "bg-primary-hover" },
  { name: "bg-secondary", label: "Secondary", swatch: "bg-secondary border border-border" },
  { name: "bg-accent-solid", label: "Accent (#FF2D0D)", swatch: "bg-accent-solid" },
  { name: "bg-accent", label: "Accent subtle", swatch: "bg-accent border border-border" },
  { name: "bg-surface-inverse", label: "Inverse neutral", swatch: "bg-surface-inverse" },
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
      title="Color, radius and shadow tokens"
      description="Live tokens from src/styles/tokens.css — constrained to 3 color families and 8px maximum radius."
    >
      <div className="space-y-2">
        <p className="text-xs font-semibold text-muted-foreground">
          3-color palette & semantic roles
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
          Radius scale (tight geometry, 8px max)
        </p>
        <div className="flex flex-wrap gap-3">
          {radiusTokens.map((radius) => (
            <div
              key={radius.label}
              className={`flex h-14 w-36 items-center justify-center border border-border-strong bg-surface-muted px-2 text-center font-mono text-xs text-foreground ${radius.cls}`}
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
