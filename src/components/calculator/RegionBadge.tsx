import { CalendarRange, MapPinned } from "lucide-react";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/utils";

interface RegionBadgeProps {
  region: string;
  anniversaryDate: string;
  className?: string;
}

export function RegionBadge({
  region,
  anniversaryDate,
  className,
}: RegionBadgeProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl border border-border-strong bg-card p-4 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent">
          <MapPinned className="size-4" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-foreground">
              Regional Anniversary Detected
            </span>
            <Badge>{region}</Badge>
          </div>
          <span className="text-xs text-muted-foreground">
            Working day exclusions apply for this region
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2">
        <CalendarRange className="size-4 text-accent" />
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            Anniversary Date
          </span>
          <span className="font-mono text-xs font-semibold text-foreground">
            {anniversaryDate}
          </span>
        </div>
      </div>
    </div>
  );
}
