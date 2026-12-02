import { AlertTriangle, CalendarDays, CheckCircle2 } from "lucide-react";
import type { CalculationOutput } from "@/domain/types/result";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/utils";
import { DateResultCard } from "./DateResultCard";
import { EmptyState } from "./EmptyState";

interface ResultsPanelProps {
  output: CalculationOutput | null;
  loading?: boolean;
  className?: string;
}

export function ResultsPanel({
  output,
  loading,
  className,
}: ResultsPanelProps) {
  if (!output && !loading) {
    return (
      <EmptyState
        title="No calculations yet"
        description="Select conditions and calculate important agreement dates."
      />
    );
  }

  if (loading) {
    return (
      <div className={cn("flex flex-col gap-3", className)}>
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-24 animate-pulse rounded-2xl border border-border bg-card"
          />
        ))}
      </div>
    );
  }

  if (output?.errors && output.errors.length > 0) {
    return (
      <div
        role="alert"
        className={cn(
          "flex flex-col gap-4 rounded-2xl border border-destructive/40 bg-destructive/10 p-5",
          className
        )}
      >
        <div className="flex items-start gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-destructive text-destructive-foreground">
            <AlertTriangle className="size-4" />
          </div>
          <div className="flex flex-col gap-0.5">
            <h3 className="text-sm font-semibold text-foreground">
              Validation Errors
            </h3>
            <p className="text-xs text-muted-foreground">
              Please resolve the following issues before calculating.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          {output.errors.map((error, index) => (
            <div
              key={index}
              className="rounded-xl border border-destructive/25 bg-background/80 px-3.5 py-2.5 text-xs text-foreground"
            >
              {error}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface text-primary">
              <CalendarDays className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <h2 className="text-base font-semibold text-foreground">
                Calculation Results
              </h2>
              <p className="text-xs text-muted-foreground">
                Generated agreement dates and deadlines.
              </p>
            </div>
          </div>

          <Badge className="font-mono">
            {output?.results?.length ?? 0} Dates
          </Badge>
        </div>

        {output?.unconditionalFormatted && (
          <div className="rounded-xl bg-primary p-3.5 text-primary-foreground shadow-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-primary-foreground" />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary-foreground/90">
                Unconditional Date
              </span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="font-mono text-lg font-bold text-primary-foreground">
                {output.unconditionalFormatted}
              </span>
              <span className="text-[11px] text-primary-foreground/80">
                Latest active condition
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {output?.results.map((result) => (
          <DateResultCard key={result.id} result={result} />
        ))}
      </div>

      {output?.exclusionSummary && (
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex flex-col gap-3">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Exclusion Summary
              </h3>
              <p className="text-xs text-muted-foreground">
                Days excluded during working day calculations.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-border bg-surface p-3">
                <span className="text-[11px] text-muted-foreground">
                  Weekends
                </span>
                <p className="mt-0.5 font-mono text-lg font-bold text-foreground">
                  {output.exclusionSummary.weekends}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface p-3">
                <span className="text-[11px] text-muted-foreground">
                  Holidays
                </span>
                <p className="mt-0.5 font-mono text-lg font-bold text-foreground">
                  {output.exclusionSummary.publicHolidays}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface p-3">
                <span className="text-[11px] text-muted-foreground">
                  Anniversary
                </span>
                <p className="mt-0.5 font-mono text-lg font-bold text-foreground">
                  {output.exclusionSummary.regionalAnniversaries}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface p-3">
                <span className="text-[11px] text-muted-foreground">
                  Xmas / LIM
                </span>
                <p className="mt-0.5 font-mono text-lg font-bold text-foreground">
                  {output.exclusionSummary.christmasDays}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
