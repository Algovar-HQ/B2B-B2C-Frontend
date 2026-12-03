import ShowcaseSection from "./ShowcaseSection";

export default function TypographyShowcase() {
  return (
    <ShowcaseSection
      id="typography"
      title="Typography"
      description="Inter UI scale paired with Geist Mono for prices, SKUs, and technical tokens."
    >
      <div className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
          Heading 1 — storefront title
        </h1>
        <h2 className="text-xl font-semibold text-foreground sm:text-3xl">
          Heading 2 — section
        </h2>
        <h3 className="text-lg font-semibold text-foreground sm:text-2xl">
          Heading 3 — subsection
        </h3>
        <h4 className="text-xl font-semibold text-foreground">
          Heading 4 — card group
        </h4>
        <h5 className="text-lg font-semibold text-foreground">
          Heading 5 — card title
        </h5>
        <h6 className="text-base font-semibold text-foreground">
          Heading 6 — small label
        </h6>
      </div>

      <hr className="border-border" />

      <div className="max-w-prose space-y-2 text-sm text-foreground">
        <p className="text-lg text-muted-foreground">
          Lead paragraph — line length constrained with max-w-prose.
        </p>
        <p>
          Body copy with <strong>strong</strong>, <em>emphasis</em>,{" "}
          <mark className="rounded-xs bg-accent px-1 text-accent-foreground">
            marked text
          </mark>
          , <code className="rounded-xs bg-muted px-1 font-mono">inline code</code>, and{" "}
          <kbd className="rounded-xs border border-border bg-surface-muted px-1 font-mono text-xs">
            Ctrl+K
          </kbd>
          .
        </p>
        <p className="text-xs text-muted-foreground">
          Small text — metadata, captions, and helper copy.
        </p>
      </div>

      <pre className="overflow-x-auto rounded-control bg-surface-muted p-3 font-mono text-xs text-foreground">
        <code>{`const tokens = "src/styles/tokens.css";`}</code>
      </pre>
    </ShowcaseSection>
  );
}
