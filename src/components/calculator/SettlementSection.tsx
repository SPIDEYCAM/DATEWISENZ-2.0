"use client";

import { BriefcaseBusiness, Landmark } from "lucide-react";
import type {
  CalculationMode,
  RestraintUnit,
} from "@/domain/types/calculator";
import {
  Badge,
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

interface SettlementSectionProps {
  mode: CalculationMode;
  preSettlementEnabled?: boolean;
  preSettlementValue?: number;
  restraintEnabled?: boolean;
  restraintValue?: number;
  restraintUnit?: RestraintUnit;
  vendorAssistanceEnabled?: boolean;
  vendorAssistanceValue?: number;
  onPreSettlementEnabledChange?: (value: boolean) => void;
  onPreSettlementValueChange?: (value: number) => void;
  onRestraintEnabledChange?: (value: boolean) => void;
  onRestraintValueChange?: (value: number) => void;
  onRestraintUnitChange?: (value: RestraintUnit) => void;
  onVendorAssistanceEnabledChange?: (value: boolean) => void;
  onVendorAssistanceValueChange?: (value: number) => void;
  className?: string;
}

export function SettlementSection({
  mode,
  preSettlementEnabled,
  preSettlementValue,
  restraintEnabled,
  restraintValue,
  restraintUnit,
  vendorAssistanceEnabled,
  vendorAssistanceValue,
  onPreSettlementEnabledChange,
  onPreSettlementValueChange,
  onRestraintEnabledChange,
  onRestraintValueChange,
  onRestraintUnitChange,
  onVendorAssistanceEnabledChange,
  onVendorAssistanceValueChange,
  className,
}: SettlementSectionProps) {
  const isBusiness = mode === "business";

  return (
    <section
      className={cn(
        "flex flex-col gap-5 rounded-2xl border border-border bg-background/40 p-5",
        className
      )}
    >
      <SectionHeader
        icon={<Landmark className="size-5" />}
        title="Inspection & Post-Settlement"
        badge={isBusiness ? <Badge variant="secondary">Business</Badge> : null}
        description={
          isBusiness
            ? "Configure pre-settlement inspection, vendor assistance, and restraint calculations."
            : "Configure pre-settlement inspection calculations."
        }
      />

      {/* Pre-Settlement Inspection */}
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <h3 className="text-sm font-semibold text-foreground">
              Pre-Settlement Inspection
            </h3>
            <p className="text-xs text-muted-foreground">
              Working days BEFORE settlement.
            </p>
          </div>
          <Switch
            checked={preSettlementEnabled}
            onCheckedChange={onPreSettlementEnabledChange}
            aria-label="Enable pre-settlement inspection"
          />
        </div>

        {preSettlementEnabled && (
          <div className="mt-4 max-w-[160px]">
            <Input
              type="number"
              min={0}
              value={preSettlementValue}
              aria-label="Pre-settlement inspection working days"
              onChange={(e) =>
                onPreSettlementValueChange?.(Number(e.target.value))
              }
              className="font-mono"
            />
          </div>
        )}
      </div>

      {/* Business Sale Features */}
      {isBusiness && (
        <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-border-strong bg-card p-4">
          <div className="flex items-center gap-2">
            <BriefcaseBusiness className="size-4 text-accent" />
            <h3 className="text-sm font-semibold text-foreground">
              Business Sale Features
            </h3>
          </div>

          <div className="rounded-xl border border-border bg-surface/70 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-foreground">
                  Vendor Assistance
                </span>
                <span className="text-xs text-muted-foreground">
                  Working days AFTER settlement.
                </span>
              </div>
              <Switch
                checked={vendorAssistanceEnabled}
                onCheckedChange={onVendorAssistanceEnabledChange}
                aria-label="Enable vendor assistance"
              />
            </div>

            {vendorAssistanceEnabled && (
              <div className="mt-3 max-w-[160px]">
                <Input
                  type="number"
                  min={0}
                  value={vendorAssistanceValue}
                  aria-label="Vendor assistance working days"
                  onChange={(e) =>
                    onVendorAssistanceValueChange?.(Number(e.target.value))
                  }
                  className="font-mono"
                />
              </div>
            )}
          </div>

          <div className="rounded-xl border border-border bg-surface/70 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold text-foreground">
                  Restraint Period
                </span>
                <span className="text-xs text-muted-foreground">
                  Post-sale restraint expiry calculation.
                </span>
              </div>
              <Switch
                checked={restraintEnabled}
                onCheckedChange={onRestraintEnabledChange}
                aria-label="Enable restraint period"
              />
            </div>

            {restraintEnabled && (
              <div className="mt-3 grid gap-3 md:grid-cols-[140px_1fr]">
                <Input
                  type="number"
                  min={0}
                  value={restraintValue}
                  aria-label="Restraint period value"
                  onChange={(e) =>
                    onRestraintValueChange?.(Number(e.target.value))
                  }
                  className="font-mono"
                />

                <Select
                  value={restraintUnit}
                  onValueChange={(v) =>
                    onRestraintUnitChange?.(v as RestraintUnit)
                  }
                >
                  <SelectTrigger aria-label="Restraint period unit">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="months">Months</SelectItem>
                    <SelectItem value="years">Years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
