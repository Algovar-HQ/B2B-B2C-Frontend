import { cva, type VariantProps } from "class-variance-authority";
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";
import { Title } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "flex items-start gap-3 rounded-control border p-3.5",
  {
    variants: {
      tone: {
        info: "border-border-strong bg-info-subtle text-info-foreground",
        success: "border-success bg-success-subtle text-success-foreground",
        warning: "border-warning bg-warning-subtle text-warning-foreground",
        error: "border-destructive bg-destructive-subtle text-accent-foreground",
      },
    },
    defaultVariants: {
      tone: "info",
    },
  },
);

const toneIcons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle,
} as const;

const iconColors = {
  info: "text-info",
  success: "text-success",
  warning: "text-warning",
  error: "text-destructive",
} as const;

export type AlertTone = keyof typeof toneIcons;

export type AlertProps = VariantProps<typeof alertVariants> & {
  tone?: AlertTone;
  title: string;
  children?: ReactNode;
  className?: string;
};

export function Alert({
  tone = "info",
  title,
  children,
  className,
}: AlertProps) {
  const Icon = toneIcons[tone];

  return (
    <div
      data-slot="alert"
      role={tone === "error" ? "alert" : "status"}
      className={cn(alertVariants({ tone, className }))}
    >
      <Icon
        className={cn("mt-0.5 size-4 shrink-0", iconColors[tone])}
        aria-hidden="true"
      />
      <div className="min-w-0">
        <Title level={5} as="p">{title}</Title>
        {children && (
          <div className="mt-0.5 text-sm text-muted-foreground">{children}</div>
        )}
      </div>
    </div>
  );
}

export default Alert;
