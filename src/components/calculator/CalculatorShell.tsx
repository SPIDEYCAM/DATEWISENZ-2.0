import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CalculatorShellProps {
  children: ReactNode;
  results?: ReactNode;
  className?: string;
}

export function CalculatorShell({
  children,
  results,
  className,
}: CalculatorShellProps) {
  return (
    <section className={cn("flex flex-col gap-8", className)}>
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="flex flex-col items-center uppercase text-foreground">
          <span className="font-oswald text-2xl font-normal tracking-[0.2em] sm:text-3xl">
            NEW ZEALAND
          </span>
          <span className="font-playfair text-4xl font-normal tracking-wide text-accent sm:text-5xl">
            WORKING DAY
          </span>
          <span className="font-oswald text-2xl font-normal tracking-[0.2em] sm:text-3xl">
            CALCULATOR
          </span>
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          Calculate agreement dates, conditions, settlement, sunset clauses, and
          working day exclusions under NZ property and business sale contracts.
        </p>
      </div>

      <div
        className={cn(
          "grid w-full items-start gap-6",
          results ? "grid-cols-1 xl:grid-cols-[1fr_420px]" : "grid-cols-1"
        )}
      >
        <div className="rounded-3xl border border-border bg-surface p-5 sm:p-6">
          <div className="flex flex-col gap-6">{children}</div>
        </div>

        {results && (
          <aside className="max-h-[75vh] overflow-y-auto rounded-3xl border border-border bg-card-elevated p-5 xl:sticky xl:top-22 xl:max-h-[calc(100vh-6.5rem)]">
            {results}
          </aside>
        )}
      </div>
    </section>
  );
}
