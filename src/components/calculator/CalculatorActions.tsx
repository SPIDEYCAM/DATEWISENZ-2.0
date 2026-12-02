"use client";

import { Calculator, Loader2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

interface CalculatorActionsProps {
  loading?: boolean;
  disabled?: boolean;
  onCalculate: () => void;
  onReset: () => void;
  className?: string;
}

export function CalculatorActions({
  loading = false,
  disabled = false,
  onCalculate,
  onReset,
  className,
}: CalculatorActionsProps) {
  return (
    <div
      className={cn(
        "sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-strong bg-card-elevated/95 p-4 shadow-lg backdrop-blur-md",
        className
      )}
    >
      <div className="flex flex-col gap-0.5">
        <h3 className="text-sm font-semibold text-foreground">
          Ready to Calculate
        </h3>
        <p className="text-xs text-muted-foreground">
          Generate working day dates, exclusions, settlement, and agreement
          deadlines.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <Button variant="outline" onClick={onReset} disabled={loading}>
          <RotateCcw className="size-4" />
          Reset
        </Button>

        <Button onClick={onCalculate} disabled={disabled || loading}>
          {loading ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Calculating...
            </>
          ) : (
            <>
              <Calculator className="size-4" />
              Calculate Dates
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
