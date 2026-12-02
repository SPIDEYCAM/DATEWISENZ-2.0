import {
  LIM_XMAS_EXCLUSION,
  STANDARD_XMAS_EXCLUSION,
} from "@/domain/constants/holidays";

export function fmt(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Parses a YYYY-MM-DD date string into a local-midnight Date without UTC offset shifts.
 */
export function parseLocalDate(value: string): Date | null {
  if (!value) {
    return null;
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

export function displayDate(date: Date): string {
  return new Intl.DateTimeFormat("en-NZ", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function shortDate(date: Date): string {
  return new Intl.DateTimeFormat("en-NZ", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function getDayName(date: Date): string {
  return new Intl.DateTimeFormat("en-NZ", {
    weekday: "long",
  }).format(date);
}

export function cloneDate(date: Date): Date {
  return new Date(date.getTime());
}

export function normalizeDate(date: Date): Date {
  const cloned = cloneDate(date);
  cloned.setHours(0, 0, 0, 0);
  return cloned;
}

export function isSameDate(a: Date, b: Date): boolean {
  return fmt(a) === fmt(b);
}

export function addDays(date: Date, days: number): Date {
  const cloned = cloneDate(date);
  cloned.setDate(cloned.getDate() + days);
  return cloned;
}

export function subtractDays(date: Date, days: number): Date {
  return addDays(date, -days);
}

export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

export function isSaturday(date: Date): boolean {
  return date.getDay() === 6;
}

export function isSunday(date: Date): boolean {
  return date.getDay() === 0;
}

export function isXmasPeriod(date: Date, isLIM = false): boolean {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const config = isLIM ? LIM_XMAS_EXCLUSION : STANDARD_XMAS_EXCLUSION;

  if (month === config.startMonth && day >= config.startDay) {
    return true;
  }

  if (month === config.endMonth && day <= config.endDay) {
    return true;
  }

  return false;
}

export function getLastDayOfMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function addMonthsSafe(date: Date, months: number): Date {
  const cloned = cloneDate(date);
  const originalDay = cloned.getDate();
  cloned.setDate(1);
  cloned.setMonth(cloned.getMonth() + months);

  const lastDay = getLastDayOfMonth(
    cloned.getFullYear(),
    cloned.getMonth() + 1
  );
  cloned.setDate(Math.min(originalDay, lastDay));

  return cloned;
}

export function addYearsSafe(date: Date, years: number): Date {
  const cloned = cloneDate(date);
  cloned.setFullYear(cloned.getFullYear() + years);
  return cloned;
}
