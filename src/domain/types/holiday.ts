export type HolidayReason =
  | "Weekend"
  | "Public Holiday"
  | "Christmas Exclusion"
  | "Regional Anniversary"
  | "Observed Holiday"
  | "LIM Exclusion";

export interface SkippedDay {
  date: string;
  reason: HolidayReason;
  description?: string;
}

export type HolidayMap = Map<string, string>;

export type HolidaySet = Set<string>;

export interface PublicHoliday {
  name: string;
  actualDate: Date;
  observedDate: Date;
  mondayised?: boolean;
}

export interface HolidayCalculationResult {
  year: number;
  holidays: HolidayMap;
  holidaySet: HolidaySet;
}

export interface ExclusionLog {
  title: string;
  skipped: SkippedDay[];
}
