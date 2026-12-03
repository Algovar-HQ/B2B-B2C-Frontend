import {
  ActionsShowcase,
  DataShowcase,
  FeedbackShowcase,
  FormShowcase,
  MediaShowcase,
  TokensShowcase,
  TypographyShowcase,
} from "@/components/showcase";

const anchors = [
  { id: "tokens", label: "Tokens" },
  { id: "typography", label: "Typography" },
  { id: "forms", label: "Forms" },
  { id: "actions", label: "Actions" },
  { id: "data", label: "Data" },
  { id: "media", label: "Media" },
  { id: "feedback", label: "Feedback" },
];

export default function ComponentsPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Design system &amp; component reference
        </h1>
        <p className="max-w-prose text-sm text-muted-foreground">
          Every element in this system renders from{" "}
          <code className="rounded-xs bg-muted px-1 font-mono">
            src/styles/tokens.css
          </code>
          . Edit a token once and test light/dark themes with the header toggle.
        </p>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {anchors.map((anchor) => (
            <a
              key={anchor.id}
              href={`#${anchor.id}`}
              className="font-medium text-primary-text hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {anchor.label}
            </a>
          ))}
        </nav>
      </div>

      <TokensShowcase />
      <TypographyShowcase />
      <FormShowcase />
      <ActionsShowcase />
      <DataShowcase />
      <MediaShowcase />
      <FeedbackShowcase />
    </div>
  );
}
