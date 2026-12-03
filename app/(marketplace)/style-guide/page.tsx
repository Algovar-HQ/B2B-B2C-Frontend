// coding-standard: maintained
import type { Metadata } from "next";
import {
  ActionsShowcase,
  DataShowcase,
  FeedbackShowcase,
  FormShowcase,
  MediaShowcase,
  OverlayShowcase,
  SchemaFormShowcase,
  TypographyShowcase,
} from "@/components/showcase";

export const metadata: Metadata = { title: "Style guide", robots: { index: false } };

const anchors = [
  { id: "typography", label: "Typography" },
  { id: "forms", label: "Forms" },
  { id: "schema-form", label: "Schema-driven form" },
  { id: "actions", label: "Actions" },
  { id: "overlays", label: "Dialogs and menus" },
  { id: "data", label: "Data" },
  { id: "media", label: "Media" },
  { id: "feedback", label: "Feedback" },
];

export default function ComponentsPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Component reference
        </h1>
        <p className="max-w-prose text-sm text-muted-foreground">
          Every element you will get from this design system, rendered with the
          real tokens. Change a value in <code className="rounded-xs bg-muted px-1 font-mono">styles/tokens.css</code>{" "}
          and the whole page follows.
        </p>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {anchors.map((anchor) => (
            <a
              key={anchor.id}
              href={`#${anchor.id}`}
              className="font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
            >
              {anchor.label}
            </a>
          ))}
        </nav>
      </div>

      <TypographyShowcase />
      <FormShowcase />
      <SchemaFormShowcase />
      <ActionsShowcase />
      <OverlayShowcase />
      <DataShowcase />
      <MediaShowcase />
      <FeedbackShowcase />
    </div>
  );
}
