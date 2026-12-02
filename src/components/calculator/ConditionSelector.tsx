"use client";

import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import {
  BUSINESS_CONDITIONS,
  PROPERTY_CONDITIONS,
} from "@/domain/constants";
import type { CalculationMode } from "@/domain/types/calculator";
import type { Condition } from "@/domain/types/condition";
import { Input, SectionHeader } from "@/components/ui";
import { cn } from "@/lib/utils";

interface ConditionSelectorProps {
  mode: CalculationMode;
  selectedConditionIds: string[];
  onSelect: (condition: Condition) => void;
  className?: string;
}

export function ConditionSelector({
  mode,
  selectedConditionIds,
  onSelect,
  className,
}: ConditionSelectorProps) {
  const [search, setSearch] = useState("");

  const conditions =
    mode === "property" ? PROPERTY_CONDITIONS : BUSINESS_CONDITIONS;

  const filteredConditions = useMemo(() => {
    const query = search.toLowerCase();
    return conditions.filter((condition) => {
      if (selectedConditionIds.includes(condition.id)) {
        return false;
      }
      return (
        condition.name.toLowerCase().includes(query) ||
        condition.clause.toLowerCase().includes(query)
      );
    });
  }, [conditions, search, selectedConditionIds]);

  const standardConditions = filteredConditions.filter(
    (c) => c.type === "standard"
  );
  const specialConditions = filteredConditions.filter(
    (c) => c.type === "special"
  );

  return (
    <section
      className={cn(
        "flex flex-col gap-5 rounded-2xl border border-border bg-background/40 p-5",
        className
      )}
    >
      <SectionHeader
        title="Conditions"
        description="Select agreement conditions to calculate deadlines and working day exclusions."
      />

      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search conditions by name or clause..."
          aria-label="Search conditions"
          className="pl-10"
        />
      </div>

      {[
        { label: "Standard Conditions", items: standardConditions },
        { label: "Special Conditions", items: specialConditions },
      ].map(
        ({ label, items }) =>
          items.length > 0 && (
            <div key={label} className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {label}
                </h3>
                <span className="text-xs text-muted-foreground">
                  {items.length} available
                </span>
              </div>

              <div className="grid gap-2">
                {items.map((condition) => (
                  <button
                    key={condition.id}
                    type="button"
                    onClick={() => onSelect(condition)}
                    className="group flex cursor-pointer items-center justify-between rounded-xl border border-border bg-card px-4 py-3 text-left transition-colors hover:border-border-strong hover:bg-card-elevated"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-foreground">
                        {condition.name}
                      </span>
                      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                        <span>{condition.clause}</span>
                        <span>•</span>
                        <span>
                          {condition.defaultDays} {condition.defaultUnit}
                        </span>
                      </div>
                    </div>

                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors group-hover:border-primary group-hover:text-accent">
                      <Plus className="size-4" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )
      )}
    </section>
  );
}
