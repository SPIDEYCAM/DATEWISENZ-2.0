"use client";

import { Clock4, Sunset } from "lucide-react";
import type { SunsetUnit } from "@/domain/types/calculator";
import {
  Input,
  SectionHeader,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@/components/ui";
import { cn } from "@/lib/utils";

interface SunsetSectionProps {
  enabled: boolean;
  value: number;
  unit: SunsetUnit;
  onEnabledChange: (enabled: boolean) => void;
  onValueChange: (value: number) => void;
  onUnitChange: (unit: SunsetUnit) => void;
  className?: string;
}

export function SunsetSection({
  enabled,
  value,
  unit,
  onEnabledChange,
  onValueChange,
  onUnitChange,
  className,
}: SunsetSectionProps) {
  return (
    <section
      className={cn(
        "flex flex-col gap-5 rounded-2xl border border-border bg-background/40 p-5",
        className
      )}
    >
      <SectionHeader
        icon={<Sunset className="size-5" />}
        title="Sunset / Longstop Date"
        description="Configure sunset clause calculations and longstop expiry dates for agreements."
      />

      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <h3 className="text-sm font-semibold text-foreground">
              Enable Sunset Clause
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Calculate a longstop date from the agreement date using calendar
              units.
            </p>
          </div>
          <Switch
            checked={enabled}
            onCheckedChange={onEnabledChange}
            aria-label="Enable sunset clause"
          />
        </div>

        {enabled && (
          <div className="mt-4 grid gap-3 md:grid-cols-[140px_1fr]">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="sunset-value"
                className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                Value
              </label>
              <Input
                id="sunset-value"
                type="number"
                min={0}
                value={value}
                onChange={(e) => onValueChange(Number(e.target.value))}
                className="font-mono"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Unit
              </span>
              <Select
                value={unit}
                onValueChange={(v) => onUnitChange(v as SunsetUnit)}
              >
                <SelectTrigger aria-label="Sunset unit">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="days">Days</SelectItem>
                  <SelectItem value="months">Months</SelectItem>
                  <SelectItem value="years">Years</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-dashed border-border-strong bg-card/70 p-4">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-accent">
          <Clock4 className="size-4" />
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-semibold text-foreground">
            Legal Reminder
          </span>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Sunset clauses are generally calculated using calendar units rather
            than working days. Always verify agreement drafting and special
            contractual wording.
          </p>
        </div>
      </div>
    </section>
  );
}
