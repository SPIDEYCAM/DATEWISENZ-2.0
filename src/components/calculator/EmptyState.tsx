import { CalendarSearch } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export function EmptyState({
  title = "Nothing here yet",
  description = "Start adding agreement details and conditions to generate calculations.",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-card/60 p-8 text-center",
        className
      )}
    >
      <div className="flex size-16 items-center justify-center rounded-2xl border border-border bg-surface text-muted-foreground">
        <CalendarSearch className="size-7" />
      </div>

      <div className="mt-5 flex max-w-xs flex-col gap-1.5">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
