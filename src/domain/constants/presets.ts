import type { CalculationMode } from "@/domain/types/calculator";

export interface PresetCondition {
  conditionId: string;
  value?: number;
  unit?: "wd" | "cd" | "weeks" | "months" | "years";
}

export interface CalculatorPreset {
  id: string;
  label: string;
  description: string;
  mode: CalculationMode;
  conditions: PresetCondition[];
  settlement?: {
    enabled: boolean;
    value: number;
    type:
      | "wd_unconditional"
      | "wd_agreement"
      | "months_unconditional"
      | "months_agreement";
  };
}

export const PROPERTY_PRESETS: CalculatorPreset[] = [
  {
    id: "standard-residential",
    label: "Standard Residential",
    description: "Finance + LIM + Building Report",
    mode: "property",
    conditions: [
      { conditionId: "finance", value: 10, unit: "wd" },
      { conditionId: "lim", value: 15, unit: "wd" },
      { conditionId: "building", value: 15, unit: "wd" },
    ],
    settlement: { enabled: true, value: 10, type: "wd_unconditional" },
  },
  {
    id: "finance-only",
    label: "Finance Only",
    description: "Simple finance condition only",
    mode: "property",
    conditions: [{ conditionId: "finance", value: 10, unit: "wd" }],
    settlement: { enabled: true, value: 10, type: "wd_unconditional" },
  },
  {
    id: "cash-offer",
    label: "Cash / No Conditions",
    description: "No finance condition — fast settlement",
    mode: "property",
    conditions: [],
    settlement: { enabled: true, value: 5, type: "wd_agreement" },
  },
  {
    id: "investment-purchase",
    label: "Investment Purchase",
    description: "Finance + Due Diligence + LIM",
    mode: "property",
    conditions: [
      { conditionId: "finance", value: 10, unit: "wd" },
      { conditionId: "due-diligence-long", value: 15, unit: "wd" },
      { conditionId: "lim", value: 15, unit: "wd" },
    ],
    settlement: { enabled: true, value: 15, type: "wd_unconditional" },
  },
  {
    id: "commercial-property",
    label: "Commercial Property",
    description: "Commercial due diligence workflow",
    mode: "property",
    conditions: [
      { conditionId: "finance", value: 15, unit: "wd" },
      { conditionId: "due-diligence-long", value: 15, unit: "wd" },
      { conditionId: "lease-approval", value: 10, unit: "wd" },
    ],
    settlement: { enabled: true, value: 20, type: "wd_unconditional" },
  },
];

export const BUSINESS_PRESETS: CalculatorPreset[] = [
  {
    id: "standard-business-sale",
    label: "Standard Business Sale",
    description: "Finance + Due Diligence + Lease Approval",
    mode: "business",
    conditions: [
      { conditionId: "business-finance", value: 10, unit: "wd" },
      { conditionId: "business-due-diligence", value: 10, unit: "wd" },
      { conditionId: "business-lease-approval", value: 5, unit: "wd" },
    ],
    settlement: { enabled: true, value: 10, type: "wd_unconditional" },
  },
  {
    id: "business-finance-only",
    label: "Finance Only",
    description: "Finance approval only",
    mode: "business",
    conditions: [{ conditionId: "business-finance", value: 10, unit: "wd" }],
    settlement: { enabled: true, value: 10, type: "wd_unconditional" },
  },
  {
    id: "cash-business-sale",
    label: "Cash Business Sale",
    description: "No finance condition",
    mode: "business",
    conditions: [
      { conditionId: "business-due-diligence", value: 5, unit: "wd" },
    ],
    settlement: { enabled: true, value: 5, type: "wd_agreement" },
  },
];

export const ALL_PRESETS: CalculatorPreset[] = [
  ...PROPERTY_PRESETS,
  ...BUSINESS_PRESETS,
];

export const PRESET_IDS = ALL_PRESETS.map((preset) => preset.id);
