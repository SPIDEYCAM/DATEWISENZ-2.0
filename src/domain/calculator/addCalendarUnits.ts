import {
  addDays,
  addMonthsSafe,
  addYearsSafe,
  fmt,
  normalizeDate,
} from "./dateFormatting";

export type CalendarUnit = "days" | "weeks" | "months" | "years";

export interface AddCalendarUnitsInput {
  startDate: Date;
  value: number;
  unit: CalendarUnit;
  excludeStartDate?: boolean;
}

export interface AddCalendarUnitsResult {
  resultDate: Date;
  formattedDate: string;
}

export function addCalendarUnits({
  startDate,
  value,
  unit,
  excludeStartDate = false,
}: AddCalendarUnitsInput): AddCalendarUnitsResult {
  let result = normalizeDate(startDate);

  if (excludeStartDate) {
    result = addDays(result, 1);
  }

  switch (unit) {
    case "days":
      result = addDays(result, value);
      break;
    case "weeks":
      result = addDays(result, value * 7);
      break;
    case "months":
      result = addMonthsSafe(result, value);
      break;
    case "years":
      result = addYearsSafe(result, value);
      break;
    default:
      throw new Error(`Unsupported calendar unit: ${unit}`);
  }

  return {
    resultDate: result,
    formattedDate: fmt(result),
  };
}

export function addCalendarDays(date: Date, days: number): Date {
  return addCalendarUnits({ startDate: date, value: days, unit: "days" })
    .resultDate;
}

export function addCalendarWeeks(date: Date, weeks: number): Date {
  return addCalendarUnits({ startDate: date, value: weeks, unit: "weeks" })
    .resultDate;
}

export function addCalendarMonths(date: Date, months: number): Date {
  return addCalendarUnits({ startDate: date, value: months, unit: "months" })
    .resultDate;
}

export function addCalendarYears(date: Date, years: number): Date {
  return addCalendarUnits({ startDate: date, value: years, unit: "years" })
    .resultDate;
}
