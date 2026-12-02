import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AlertTone = "info" | "success" | "warning" | "error";

export type AlertProps = {
  tone?: AlertTone;
  title: string;
  children?: ReactNode;
  className?: string;
};

const toneStyles: Record<AlertTone, string> = {
  info: "border-primary bg-info-subtle",
  success: "border-primary bg-success-subtle",
  warning: "border-accent-solid bg-warning-subtle",
  error: "border-accent-solid bg-destructive-subtle",
};

const markStyles: Record<AlertTone, string> = {
  info: "text-primary",
  success: "text-primary",
  warning: "text-accent-foreground",
  error: "text-accent-foreground",
};

export default function Alert({
  tone = "info",
  title,
  children,
  className,
}: AlertProps) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex gap-3 rounded-control border p-3",
        toneStyles[tone],
        className,
      )}
    >
      <span aria-hidden="true" className={cn("text-sm font-bold", markStyles[tone])}>
        {tone === "error" ? "!" : "i"}
      </span>
      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
        {children && (
          <div className="mt-0.5 text-sm text-muted-foreground">{children}</div>
        )}
      </div>
    </div>
  );
}
