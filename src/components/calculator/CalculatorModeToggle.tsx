"use client";

import { BriefcaseBusiness, Building2 } from "lucide-react";
import type { CalculationMode } from "@/domain/types/calculator";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/utils";

interface CalculatorModeToggleProps {
  mode: CalculationMode;
  onChange: (mode: CalculationMode) => void;
  className?: string;
}

const MODES: {
  id: CalculationMode;
  title: string;
  subtitle: string;
  icon: typeof Building2;
}[] = [
  {
    id: "property",
    title: "Property",
    subtitle: "ADLS / REINZ agreements",
    icon: Building2,
  },
  {
    id: "business",
    title: "Business",
    subtitle: "Business sale agreements",
    icon: BriefcaseBusiness,
  },
];

export function CalculatorModeToggle({
  mode,
  onChange,
  className,
}: CalculatorModeToggleProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-foreground">
          Calculator Type
        </span>
        <p className="text-xs text-muted-foreground">
          Select whether you are calculating dates for a property sale agreement
          or a business sale agreement.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {MODES.map(({ id, title, subtitle, icon: Icon }) => {
          const isActive = mode === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(id)}
              className={cn(
                "flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all",
                isActive
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card hover:border-border-strong hover:bg-card-elevated"
              )}
            >
              <div className="flex items-start gap-3">
                <div
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl border",
                    isActive
                      ? "border-primary-foreground/20 bg-primary-foreground/10"
                      : "border-border bg-surface text-accent"
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">{title}</span>
                  <span
                    className={cn(
                      "text-xs",
                      isActive
                        ? "text-primary-foreground/85"
                        : "text-muted-foreground"
                    )}
                  >
                    {subtitle}
                  </span>
                </div>
              </div>

              {isActive && (
                <Badge
                  variant="secondary"
                  className="bg-primary-foreground/15 text-[10px] uppercase tracking-wider text-primary-foreground"
                >
                  Active
                </Badge>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
