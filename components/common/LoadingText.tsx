// coding-standard: maintained
/** Fallback for a `<Suspense>` without its own skeleton. */
export default function LoadingText({ children }: { children: string }) {
  return (
    <p role="status" className="text-sm text-muted-foreground">
      {children}
    </p>
  );
}
