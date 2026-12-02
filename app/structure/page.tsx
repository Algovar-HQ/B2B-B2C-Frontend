import { PlaceholderCard } from "@/components/examples";

const folders = [
  {
    title: "app/",
    description: "Routes only. page.tsx composes components; layout.tsx holds shared chrome.",
    tags: ["page.tsx", "layout.tsx"],
  },
  {
    title: "components/ui/",
    description: "Generic primitives reused anywhere: Button, Card, Badge.",
    tags: ["Server or Client"],
  },
  {
    title: "components/layout/",
    description: "Header/footer and other UI shared across pages.",
    tags: ["rendered by layout"],
  },
  {
    title: "components/examples/",
    description: "Reference component to copy when starting a new feature. Remove when real features arrive.",
    tags: ["PlaceholderCard"],
  },
  {
    title: "lib/",
    description: "Shared data, constants and functions. No JSX here.",
    tags: ["navigation.ts"],
  },
];

export default function StructurePage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Project structure</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          This page reuses the same components as the home page. Pages stay thin;
          all markup lives in <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">components/</code>.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {folders.map((folder) => (
          <PlaceholderCard key={folder.title} {...folder} />
        ))}
      </div>
    </div>
  );
}
