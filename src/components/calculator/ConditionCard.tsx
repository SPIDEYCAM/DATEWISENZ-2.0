"use client";

import { Info, Trash2 } from "lucide-react";
import type {
  Condition,
  ConditionBaseDate,
  ConditionUnit,
} from "@/domain/types/condition";
import {
  Badge,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
} from "@/components/ui";
import { cn } from "@/lib/utils";

interface ConditionCardProps {
  condition: Condition;
  enabled: boolean;
  value: number;
  unit: ConditionUnit;
  baseDate: ConditionBaseDate;
  onBaseDateChange: (baseDate: ConditionBaseDate) => void;
  onToggle: (enabled: boolean) => void;
  onValueChange: (value: number) => void;
  onUnitChange: (unit: ConditionUnit) => void;
  onRemove: () => void;
  className?: string;
}

const UNIT_OPTIONS: { label: string; value: ConditionUnit }[] = [
  { label: "Working Days", value: "wd" },
  { label: "Calendar Days", value: "cd" },
  { label: "Weeks", value: "weeks" },
  { label: "Months", value: "months" },
  { label: "Years", value: "years" },
];

export function ConditionCard({
  condition,
  enabled,
  value,
  unit,
  baseDate,
  onToggle,
  onValueChange,
  onUnitChange,
  onBaseDateChange,
  onRemove,
  className,
}: ConditionCardProps) {
  const valueId = `condition-value-${condition.id}`;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card transition-opacity",
        enabled ? "opacity-100" : "opacity-65",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 h-0.5 bg-primary" />

      <div className="flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-semibold text-foreground sm:text-base">
                {condition.name}
              </h3>
              <Badge variant="secondary" className="font-mono text-[10px]">
                {condition.clause}
              </Badge>
              {condition.isLIM && <Badge className="text-[10px]">LIM</Badge>}
              {condition.type === "special" && (
                <Badge variant="outline" className="text-[10px]">
                  Special
                </Badge>
              )}
              {condition.type === "custom" && (
                <Badge variant="outline" className="text-[10px]">
                  Custom
                </Badge>
              )}
            </div>

            {condition.hint && (
              <div className="flex items-start gap-2 rounded-xl border border-border bg-surface/70 px-3 py-2">
                <Info className="mt-0.5 size-3.5 shrink-0 text-accent" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {condition.hint}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Switch
              checked={enabled}
              onCheckedChange={onToggle}
              aria-label={`Toggle ${condition.name}`}
            />
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${condition.name}`}
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-destructive hover:bg-destructive hover:text-destructive-foreground"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={valueId}
              className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
            >
              Value
            </label>
            <Input
              id={valueId}
              type="number"
              min={0}
              value={value}
              onChange={(e) => onValueChange(Number(e.target.value))}
              className="font-mono"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Calculation Unit
            </span>
            <Select
              value={unit}
              onValueChange={(v) => onUnitChange(v as ConditionUnit)}
            >
              <SelectTrigger aria-label={`Unit for ${condition.name}`}>
                <SelectValue placeholder="Select unit" />
              </SelectTrigger>
              <SelectContent>
                {UNIT_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Calculate From
            </span>
            <Select
              value={baseDate}
              onValueChange={(v) => onBaseDateChange(v as ConditionBaseDate)}
            >
              <SelectTrigger aria-label={`Base date for ${condition.name}`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="agreement">Agreement Date</SelectItem>
                <SelectItem value="unconditional">
                  Unconditional Date
                </SelectItem>
                <SelectItem value="settlement">Settlement Date</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {condition.noticeChain && (
          <div className="rounded-xl border border-dashed border-border-strong bg-surface/50 p-3.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">
              Notice Chain
            </span>
            <h4 className="mt-0.5 text-xs font-semibold text-foreground">
              {condition.noticeChain.title}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {condition.noticeChain.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
