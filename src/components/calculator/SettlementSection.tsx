"use client";

import { BriefcaseBusiness, Landmark } from "lucide-react";
import type {
  CalculationMode,
  RestraintUnit,
  SettlementCalculationType,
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
  settlementEnabled: boolean;
  settlementValue: number;
  settlementType: SettlementCalculationType;
  preSettlementEnabled?: boolean;
  preSettlementValue?: number;
  restraintEnabled?: boolean;
  restraintValue?: number;
  restraintUnit?: RestraintUnit;
  vendorAssistanceEnabled?: boolean;
  vendorAssistanceValue?: number;
  onSettlementEnabledChange: (value: boolean) => void;
  onSettlementValueChange: (value: number) => void;
  onSettlementTypeChange: (value: SettlementCalculationType) => void;
  onPreSettlementEnabledChange?: (value: boolean) => void;
  onPreSettlementValueChange?: (value: number) => void;
  onRestraintEnabledChange?: (value: boolean) => void;
  onRestraintValueChange?: (value: number) => void;
  onRestraintUnitChange?: (value: RestraintUnit) => void;
  onVendorAssistanceEnabledChange?: (value: boolean) => void;
  onVendorAssistanceValueChange?: (value: number) => void;
  className?: string;
}

const SETTLEMENT_OPTIONS: {
  label: string;
  value: SettlementCalculationType;
}[] = [
  { label: "Working Days from Unconditional", value: "wd_unconditional" },
  { label: "Working Days from Agreement", value: "wd_agreement" },
  { label: "Months from Unconditional", value: "months_unconditional" },
  { label: "Months from Agreement", value: "months_agreement" },
];

export function SettlementSection({
  mode,
  settlementEnabled,
  settlementValue,
  settlementType,
  preSettlementEnabled,
  preSettlementValue,
  restraintEnabled,
  restraintValue,
  restraintUnit,
  vendorAssistanceEnabled,
  vendorAssistanceValue,
  onSettlementEnabledChange,
  onSettlementValueChange,
  onSettlementTypeChange,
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
        title="Settlement"
        badge={isBusiness ? <Badge variant="secondary">Business</Badge> : null}
        description="Configure settlement, inspection, vendor assistance, and restraint calculations."
      />

      {/* Settlement Date */}
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <h3 className="text-sm font-semibold text-foreground">
              Settlement Date
            </h3>
            <p className="text-xs text-muted-foreground">
              Calculate settlement relative to agreement or unconditional date.
            </p>
          </div>
          <Switch
            checked={settlementEnabled}
            onCheckedChange={onSettlementEnabledChange}
            aria-label="Enable settlement date"
          />
        </div>

        {settlementEnabled && (
          <div className="mt-4 grid gap-3 md:grid-cols-[140px_1fr]">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="settlement-value"
                className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                Value
              </label>
              <Input
                id="settlement-value"
                type="number"
                min={0}
                value={settlementValue}
                onChange={(e) =>
                  onSettlementValueChange(Number(e.target.value))
                }
                className="font-mono"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Calculation Type
              </span>
              <Select
                value={settlementType}
                onValueChange={(v) =>
                  onSettlementTypeChange(v as SettlementCalculationType)
                }
              >
                <SelectTrigger aria-label="Settlement calculation type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SETTLEMENT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </div>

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
