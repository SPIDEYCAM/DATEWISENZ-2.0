import type { SkippedDay } from "./holiday";

export type ResultType =
  | "condition"
  | "settlement"
  | "sunset"
  | "presettlement"
  | "restraint"
  | "vendor-assistance"
  | "unconditional";

export interface CalcResult {
  id: string;
  label: string;
  subLabel?: string;
  date: Date;
  formattedDate: string;
  displayDate: string;
  dayName: string;
  type: ResultType;
  clause?: string;
  custom?: boolean;
}

export interface WorkingLog {
  title: string;
  from: string;
  fromLabel?: string;
  days: number;
  unit: string;
  result: string;
  skipped: SkippedDay[];
  notes?: string;
}

export interface ExclusionSummary {
  total: number;
  weekends: number;
  publicHolidays: number;
  christmasDays: number;
  regionalAnniversaries: number;
  limExclusions: number;
}

export interface CalculationOutput {
  results: CalcResult[];
  workings: WorkingLog[];
  exclusions: SkippedDay[];
  exclusionSummary?: ExclusionSummary;
  unconditionalDate?: Date | null;
  unconditionalFormatted?: string | null;
  success: boolean;
  errors?: string[];
}
