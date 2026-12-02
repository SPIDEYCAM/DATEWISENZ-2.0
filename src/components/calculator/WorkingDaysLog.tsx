import { ArrowRight, Ban, CalendarClock } from "lucide-react";
import type { WorkingLog } from "@/domain/types/result";
import { Badge, SectionHeader } from "@/components/ui";
import { cn } from "@/lib/utils";

interface WorkingDaysLogProps {
  workings: WorkingLog[];
  className?: string;
}

export function WorkingDaysLog({ workings, className }: WorkingDaysLogProps) {
  if (workings.length === 0) {
    return null;
  }

  return (
    <section className={cn("flex flex-col gap-5", className)}>
      <SectionHeader
        icon={<CalendarClock className="size-5" />}
        title="Working Day Audit Trail"
        description="Detailed calculation logs including excluded days, holidays, and anniversary adjustments."
      />

      <div className="max-h-[720px] overflow-y-auto pr-1">
        <div className="flex flex-col gap-3">
          {workings.map((log, index) => (
            <div
              key={`${log.title}-${index}`}
              className="rounded-2xl border border-border bg-card p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-foreground sm:text-base">
                      {log.title}
                    </h3>
                    <Badge variant="secondary" className="font-mono text-xs">
                      {log.days} {log.unit}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {log.fromLabel || "Start Date"}
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-3.5 py-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      From
                    </span>
                    <span className="font-mono text-xs font-semibold text-foreground sm:text-sm">
                      {log.from}
                    </span>
                  </div>

                  <ArrowRight className="size-4 text-accent" />

                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      Result
                    </span>
                    <span className="font-mono text-xs font-semibold text-foreground sm:text-sm">
                      {log.result}
                    </span>
                  </div>
                </div>
              </div>

              {log.notes && (
                <div className="mt-3 rounded-xl border border-dashed border-border bg-surface/50 p-3">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {log.notes}
                  </p>
                </div>
              )}

              {log.skipped.length > 0 && (
                <div className="mt-4 flex flex-col gap-2">
                  <div className="flex items-center gap-1.5">
                    <Ban className="size-3.5 text-muted-foreground" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Excluded Days ({log.skipped.length})
                    </span>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {log.skipped.map((skipped, skippedIndex) => (
                      <div
                        key={`${skipped.date}-${skippedIndex}`}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface px-3 py-2"
                      >
                        <div className="flex flex-col">
                          <span className="text-xs font-medium text-foreground">
                            {skipped.reason}
                          </span>
                          {skipped.description && (
                            <span className="text-[11px] text-muted-foreground">
                              {skipped.description}
                            </span>
                          )}
                          <span className="font-mono text-[11px] text-muted-foreground/80">
                            {skipped.date}
                          </span>
                        </div>

                        <Badge variant="outline" className="text-[10px]">
                          Excluded
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
