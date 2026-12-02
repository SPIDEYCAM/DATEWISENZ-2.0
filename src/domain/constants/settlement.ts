import type {
  RestraintUnit,
  SettlementCalculationType,
  SunsetUnit,
} from "@/domain/types/calculator";

export interface SettlementOption {
  label: string;
  value: SettlementCalculationType;
  description: string;
}

export interface SunsetOption {
  label: string;
  value: SunsetUnit;
}

export interface RestraintOption {
  label: string;
  value: RestraintUnit;
}

export const DEFAULT_SETTLEMENT = {
  enabled: true,
  value: 10,
  type: "wd_unconditional" as SettlementCalculationType,
};

export const DEFAULT_PRE_SETTLEMENT = {
  enabled: false,
  value: 2,
};

export const DEFAULT_SUNSET = {
  enabled: false,
  value: 6,
  unit: "months" as SunsetUnit,
};

export const DEFAULT_RESTRAINT = {
  enabled: false,
  value: 2,
  unit: "years" as RestraintUnit,
};

export const DEFAULT_VENDOR_ASSISTANCE = {
  enabled: false,
  value: 10,
};

export const SETTLEMENT_OPTIONS: SettlementOption[] = [
  {
    label: "Working days from unconditional date",
    value: "wd_unconditional",
    description: "Most common residential settlement structure.",
  },
  {
    label: "Working days from agreement date",
    value: "wd_agreement",
    description: "Settlement calculated directly from agreement date.",
  },
  {
    label: "Calendar months from unconditional date",
    value: "months_unconditional",
    description: "Long-form settlement from unconditional date.",
  },
  {
    label: "Calendar months from agreement date",
    value: "months_agreement",
    description: "Off-plan or future-build style settlement.",
  },
];

export const SUNSET_OPTIONS: SunsetOption[] = [
  { label: "Calendar Days", value: "days" },
  { label: "Calendar Months", value: "months" },
  { label: "Calendar Years", value: "years" },
];

export const RESTRAINT_OPTIONS: RestraintOption[] = [
  { label: "Months from settlement", value: "months" },
  { label: "Years from settlement", value: "years" },
];

export const COMMON_SETTLEMENT_RANGES = {
  residential: { min: 5, recommended: 10, max: 20 },
  commercial: { min: 10, recommended: 20, max: 60 },
  offPlan: { minMonths: 3, recommendedMonths: 6, maxMonths: 24 },
};

export const SPECIAL_DATE_LABELS = {
  settlement: "Settlement Date",
  preSettlement: "Pre-Settlement Inspection",
  sunset: "Sunset / Longstop Date",
  restraint: "Restraint of Trade Period",
  vendorAssistance: "Vendor Assistance Period",
} as const;
