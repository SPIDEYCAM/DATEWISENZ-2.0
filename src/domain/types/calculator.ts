import type {
  ConditionUnit,
  ConditionBaseDate,
  SelectedCondition,
} from "./condition";
import type { CalculationOutput } from "./result";

export type CalculationMode = "property" | "business";

export type SettlementCalculationType =
  | "wd_unconditional"
  | "wd_agreement"
  | "months_unconditional"
  | "months_agreement";

export type SunsetUnit = "days" | "months" | "years";

export type RestraintUnit = "months" | "years";

export interface AgreementDetails {
  agreementDate: Date | null;
  propertyAddress?: string;
  businessAddress?: string;
  businessName?: string;
}

export interface SettlementState {
  enabled: boolean;
  value: number;
  type: SettlementCalculationType;
}

export interface PreSettlementState {
  enabled: boolean;
  value: number;
}

export interface SunsetState {
  enabled: boolean;
  value: number;
  unit: SunsetUnit;
}

export interface RestraintState {
  enabled: boolean;
  value: number;
  unit: RestraintUnit;
}

export interface VendorAssistanceState {
  enabled: boolean;
  value: number;
}

export interface CustomConditionInput {
  id: string;
  label: string;
  description?: string;
  clause?: string;
  value: number;
  unit: ConditionUnit;
  baseDate: ConditionBaseDate;
  enabled: boolean;
}

export interface CalculatorInput {
  mode: CalculationMode;
  agreement: AgreementDetails;
  selectedConditions: SelectedCondition[];
  customConditions?: CustomConditionInput[];
  settlement?: SettlementState;
  preSettlement?: PreSettlementState;
  sunset?: SunsetState;
  restraint?: RestraintState;
  vendorAssistance?: VendorAssistanceState;
}

export interface CalculatorState {
  input: CalculatorInput;
  output: CalculationOutput | null;
  loading: boolean;
  error: string | null;
}

export interface ValidationError {
  field: string;
  message: string;
}
