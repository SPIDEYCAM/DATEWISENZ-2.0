"use client";

import { CalendarDays, MapPin } from "lucide-react";
import type { CalculationMode } from "@/domain/types/calculator";
import { Input, SectionHeader } from "@/components/ui";
import { cn } from "@/lib/utils";
import { RegionBadge } from "./RegionBadge";

interface AgreementSectionProps {
  mode: CalculationMode;
  agreementDate: string;
  address: string;
  businessName?: string;
  detectedRegion?: string | null;
  anniversaryDate?: string | null;
  onAgreementDateChange: (value: string) => void;
  onAddressChange: (value: string) => void;
  onBusinessNameChange?: (value: string) => void;
  className?: string;
}

export function AgreementSection({
  mode,
  agreementDate,
  address,
  businessName,
  detectedRegion,
  anniversaryDate,
  onAgreementDateChange,
  onAddressChange,
  onBusinessNameChange,
  className,
}: AgreementSectionProps) {
  const isBusiness = mode === "business";

  return (
    <section
      className={cn(
        "flex flex-col gap-5 rounded-2xl border border-border bg-background/40 p-5",
        className
      )}
    >
      <SectionHeader
        icon={<CalendarDays className="size-5" />}
        title="Agreement Details"
        description="Enter the base agreement information used for working day and settlement calculations."
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="agreement-date"
            className="text-sm font-medium text-foreground"
          >
            Agreement Date
          </label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="agreement-date"
              type="date"
              value={agreementDate}
              onChange={(e) => onAgreementDateChange(e.target.value)}
              className="pl-10 font-mono"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            The date the agreement is signed or deemed executed.
          </p>
        </div>

        {isBusiness && (
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="business-name"
              className="text-sm font-medium text-foreground"
            >
              Business Name
            </label>
            <Input
              id="business-name"
              type="text"
              value={businessName}
              placeholder="Example: Auckland Cafe Group"
              onChange={(e) => onBusinessNameChange?.(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Optional reference for the business transaction.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="agreement-address"
          className="text-sm font-medium text-foreground"
        >
          {isBusiness ? "Business Address" : "Property Address"}
        </label>
        <div className="relative">
          <MapPin className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="agreement-address"
            type="text"
            value={address}
            placeholder={
              isBusiness
                ? "Enter business premises address"
                : "Enter property address"
            }
            onChange={(e) => onAddressChange(e.target.value)}
            className="pl-10"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Used to detect regional anniversary exclusions for working day
          calculations.
        </p>
      </div>

      {(detectedRegion || anniversaryDate) && (
        <RegionBadge
          region={detectedRegion || ""}
          anniversaryDate={anniversaryDate || ""}
        />
      )}
    </section>
  );
}
