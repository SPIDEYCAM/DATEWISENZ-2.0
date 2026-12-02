export type AnniversaryRule =
  | "nearest_monday"
  | "last_monday_before"
  | "first_monday"
  | "second_monday"
  | "fourth_monday"
  | "friday_before"
  | "easter_tuesday"
  | "fixed_date";

export interface RegionalAnniversary {
  id: string;
  name: string;
  rule: AnniversaryRule;
  month?: number;
  day?: number;
  nth?: number;
  weekday?: number;
  keywords: string[];
  aliases?: string[];
  notes?: string;
}

export interface DetectedRegion {
  id: string;
  name: string;
  matchedKeyword: string;
  anniversaryDate: Date;
  formattedDate: string;
}

export interface AnniversaryCalculationResult {
  region: RegionalAnniversary | null;
  date: Date | null;
  formattedDate: string | null;
}
