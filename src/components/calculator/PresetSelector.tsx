"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Clock3, Sparkles } from "lucide-react";
import {
  BUSINESS_PRESETS,
  PROPERTY_PRESETS,
  type CalculatorPreset,
} from "@/domain/constants/presets";
import type { CalculationMode } from "@/domain/types/calculator";
import { Badge, SectionHeader } from "@/components/ui";
import { cn } from "@/lib/utils";

interface PresetSelectorProps {
  mode: CalculationMode;
  activePresetId?: string;
  onSelect: (preset: CalculatorPreset) => void;
  className?: string;
}

export function PresetSelector({
  mode,
  activePresetId,
  onSelect,
  className,
}: PresetSelectorProps) {
  const [expanded, setExpanded] = useState(true);
  const presets = mode === "property" ? PROPERTY_PRESETS : BUSINESS_PRESETS;

  return (
    <section
      className={cn(
        "flex flex-col gap-5 rounded-2xl border border-border bg-background/40 p-5",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <SectionHeader
          icon={<Sparkles className="size-5" />}
          title="Quick Presets"
          description={`Start with common ${
            mode === "property" ? "property" : "business"
          } agreement templates and automatically populate conditions.`}
        />

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={expanded ? "Hide quick presets" : "Show quick presets"}
          className="flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-card px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-card-elevated hover:text-foreground"
        >
          <span>{expanded ? "Hide" : "Show"}</span>
          {expanded ? (
            <ChevronUp className="size-3.5" />
          ) : (
            <ChevronDown className="size-3.5" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="grid gap-3 sm:grid-cols-2">
        {presets.map((preset) => {
          const isActive = preset.id === activePresetId;

          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect(preset)}
              className={cn(
                "flex cursor-pointer flex-col justify-between gap-3 rounded-2xl border p-4 text-left transition-all",
                isActive
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card hover:border-border-strong hover:bg-card-elevated"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold">{preset.label}</h3>
                  <p
                    className={cn(
                      "text-xs leading-relaxed",
                      isActive
                        ? "text-primary-foreground/85"
                        : "text-muted-foreground"
                    )}
                  >
                    {preset.description}
                  </p>
                </div>

                <div
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-lg border",
                    isActive
                      ? "border-primary-foreground/20 bg-primary-foreground/10"
                      : "border-border bg-surface"
                  )}
                >
                  <Clock3 className="size-4" />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {preset.conditions.slice(0, 4).map((condition) => (
                  <Badge
                    key={condition.conditionId}
                    variant={isActive ? "secondary" : "outline"}
                    className="text-[10px]"
                  >
                    {condition.conditionId}
                  </Badge>
                ))}
                {preset.conditions.length > 4 && (
                  <Badge
                    variant={isActive ? "secondary" : "outline"}
                    className="text-[10px]"
                  >
                    +{preset.conditions.length - 4} more
                  </Badge>
                )}
              </div>

              <div
                className={cn(
                  "flex items-center justify-between border-t pt-3 text-xs",
                  isActive
                    ? "border-primary-foreground/15 text-primary-foreground/85"
                    : "border-border text-muted-foreground"
                )}
              >
                <span>{preset.conditions.length} conditions</span>
                {preset.settlement && (
                  <span className="font-mono">
                    Settlement: {preset.settlement.value} wd
                  </span>
                )}
              </div>
            </button>
          );
        })}
        </div>
      )}
    </section>
  );
}
