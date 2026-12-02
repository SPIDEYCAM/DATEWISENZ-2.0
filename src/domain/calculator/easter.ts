import { addDays, fmt, normalizeDate } from "./dateFormatting";

export interface EasterDates {
  easterSunday: Date;
  goodFriday: Date;
  easterMonday: Date;
  easterTuesday: Date;
}

export interface EasterFormattedDates {
  easterSunday: string;
  goodFriday: string;
  easterMonday: string;
  easterTuesday: string;
}

export function calculateEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  return normalizeDate(new Date(year, month - 1, day));
}

export function getEasterDates(year: number): EasterDates {
  const easterSunday = calculateEasterSunday(year);
  const goodFriday = addDays(easterSunday, -2);
  const easterMonday = addDays(easterSunday, 1);
  const easterTuesday = addDays(easterSunday, 2);

  return { easterSunday, goodFriday, easterMonday, easterTuesday };
}

export function getFormattedEasterDates(year: number): EasterFormattedDates {
  const dates = getEasterDates(year);

  return {
    easterSunday: fmt(dates.easterSunday),
    goodFriday: fmt(dates.goodFriday),
    easterMonday: fmt(dates.easterMonday),
    easterTuesday: fmt(dates.easterTuesday),
  };
}

export function isGoodFriday(date: Date): boolean {
  const easter = getEasterDates(date.getFullYear());
  return fmt(date) === fmt(easter.goodFriday);
}

export function isEasterMonday(date: Date): boolean {
  const easter = getEasterDates(date.getFullYear());
  return fmt(date) === fmt(easter.easterMonday);
}

export function isEasterTuesday(date: Date): boolean {
  const easter = getEasterDates(date.getFullYear());
  return fmt(date) === fmt(easter.easterTuesday);
}
