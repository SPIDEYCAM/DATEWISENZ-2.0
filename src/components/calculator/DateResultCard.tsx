import {
  BriefcaseBusiness,
  CalendarDays,
  Clock3,
  FileCheck,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import type { CalcResult } from "@/domain/types/result";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/utils";

interface DateResultCardProps {
  result: CalcResult;
  className?: string;
}

function renderResultIcon(type: CalcResult["type"]) {
  switch (type) {
    case "condition":
      return <FileCheck className="size-4" />;
    case "settlement":
      return <Landmark className="size-4" />;
    case "vendor-assistance":
      return <BriefcaseBusiness className="size-4" />;
    case "restraint":
      return <ShieldCheck className="size-4" />;
    default:
      return <CalendarDays className="size-4" />;
  }
}

function getResultBadge(type: CalcResult["type"]) {
  switch (type) {
    case "condition":
      return "Condition";
    case "settlement":
      return "Settlement";
    case "sunset":
      return "Sunset";
    case "presettlement":
      return "Inspection";
    case "restraint":
      return "Restraint";
    case "vendor-assistance":
      return "Vendor";
    case "unconditional":
      return "Unconditional";
    default:
      return "Date";
  }
}

export function DateResultCard({ result, className }: DateResultCardProps) {
  const isSettlement = result.type === "settlement";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-border-strong",
        className
      )}
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-0.5",
          isSettlement ? "bg-violet-600 dark:bg-violet-400" : "bg-primary"
        )}
      />

      <div className="flex flex-col gap-4 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-xl",
                isSettlement
                  ? "bg-violet-600 text-white dark:bg-violet-400 dark:text-[#141715]"
                  : "bg-surface text-accent"
              )}
            >
              {renderResultIcon(result.type)}
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  {result.label}
                </h3>
                <Badge
                  variant="secondary"
                  className={cn(
                    "text-[10px]",
                    isSettlement &&
                      "bg-violet-600 text-white dark:bg-violet-400 dark:text-[#141715]"
                  )}
                >
                  {getResultBadge(result.type)}
                </Badge>
                {result.custom && (
                  <Badge variant="outline" className="text-[10px]">
                    Custom
                  </Badge>
                )}
              </div>

              {result.subLabel && (
                <p className="font-mono text-xs text-muted-foreground">
                  {result.subLabel}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end text-right">
            <span className="text-base font-bold tracking-tight text-foreground sm:text-lg">
              {result.displayDate}
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              {result.dayName}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {result.clause && (
              <Badge variant="outline" className="font-mono text-[10px]">
                {result.clause}
              </Badge>
            )}
            <Badge variant="outline" className="font-mono text-[10px]">
              {result.formattedDate}
            </Badge>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Clock3 className="size-3" />
            <span>Calculated Result</span>
          </div>
        </div>
      </div>
    </div>
  );
}
