import ShowcaseSection from "./ShowcaseSection";

export default function TypographyShowcase() {
  return (
    <ShowcaseSection
      id="typography"
      title="Typography"
      description="Every heading level, text style and inline element using the project type scale."
    >
      <div className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight text-foreground">
          Heading 1 — storefront title
        </h1>
        <h2 className="text-3xl font-semibold text-foreground">
          Heading 2 — section
        </h2>
        <h3 className="text-2xl font-semibold text-foreground">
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

      <div className="space-y-2 text-sm text-foreground">
        <p className="text-lg text-muted-foreground">
          Lead paragraph — slightly larger and quieter than body copy.
        </p>
        <p>
          Body copy with <strong>strong</strong>, <em>emphasis</em>,{" "}
          <mark className="rounded-xs bg-accent px-0.5 text-accent-foreground">
            marked text
          </mark>
          , <code className="rounded-xs bg-muted px-1 font-mono">inline code</code>,{" "}
          <kbd className="rounded-xs border border-border bg-surface-muted px-1 font-mono text-xs">
            Ctrl+K
          </kbd>
          , <abbr title="Business to business" className="underline decoration-dotted">
            B2B
          </abbr>
          , a <time dateTime="2027-01-01">launch date</time>, subscripts H
          <sub>2</sub>O and superscripts x<sup>2</sup>.
        </p>
        <p className="text-xs text-muted-foreground">
          Small text — used for metadata, captions and helper copy.
        </p>
        <blockquote className="border-l-2 border-primary pl-4 text-sm italic text-muted-foreground">
          <q>Source with confidence.</q>
          <cite className="mt-1 block text-xs not-italic text-subtle">
            — Buyer Central
          </cite>
        </blockquote>
      </div>

      <pre className="overflow-x-auto rounded-control bg-surface-muted p-3 font-mono text-xs text-foreground">
        <code>{`const tokens = "styles/tokens.css";\nconsole.log(tokens);`}</code>
      </pre>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <p className="mb-1 text-xs font-semibold text-muted-foreground">
            Unordered list
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-foreground">
            <li>Verified suppliers</li>
            <li>Order protection</li>
            <li>Shipping deals</li>
          </ul>
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold text-muted-foreground">
            Ordered list
          </p>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-foreground">
            <li>Find a product</li>
            <li>Request a quote</li>
            <li>Place an order</li>
          </ol>
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold text-muted-foreground">
            Description list
          </p>
          <dl className="text-sm">
            <dt className="font-semibold text-foreground">MOQ</dt>
            <dd className="text-muted-foreground">10 pieces</dd>
            <dt className="mt-1 font-semibold text-foreground">Lead time</dt>
            <dd className="text-muted-foreground">7 days</dd>
          </dl>
        </div>
      </div>
    </ShowcaseSection>
  );
}
