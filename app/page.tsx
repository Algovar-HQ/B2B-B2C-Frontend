import { ClickCounter, PlaceholderCard } from "@/components/examples";

const features = [
  {
    title: "Components, not pages",
    description:
      "Every piece of UI lives in components/. Pages only choose which components to render and pass them data.",
    tags: ["components/ui", "components/layout"],
  },
  {
    title: "Server by default",
    description:
      "Components here are Server Components unless they need state, event handlers or browser APIs.",
    tags: ["no directive", '"use client"'],
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Hello World</h1>
        <p className="text-muted-foreground">
          Starter structure for the B2B / B2C frontend. See the{" "}
          <a href="/structure" className="underline">
            structure page
          </a>{" "}
          for the full map.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <PlaceholderCard key={feature.title} {...feature} />
        ))}
      </div>

      <section className="rounded-surface border border-border p-6">
        <h2 className="text-lg font-semibold">Interactive example</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          A Client Component rendered from this Server Component page.
        </p>
        <div className="mt-4">
          <ClickCounter />
        </div>
      </section>
    </div>
  );
}
