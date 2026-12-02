import { REGIONAL_ANNIVERSARIES } from "@/domain/constants/regions";
import type {
  AnniversaryCalculationResult,
  DetectedRegion,
  RegionalAnniversary,
} from "@/domain/types/region";
import { addDays, fmt, normalizeDate } from "./dateFormatting";
import { getEasterDates } from "./easter";

function createDate(year: number, month: number, day: number): Date {
  return normalizeDate(new Date(year, month - 1, day));
}

function getNearestMonday(date: Date): Date {
  const day = date.getDay();
  if (day === 1) {
    return date;
  }

  const previousMonday = addDays(date, -(day - 1));
  const nextMonday = addDays(previousMonday, 7);

  const prevDistance = Math.abs(date.getTime() - previousMonday.getTime());
  const nextDistance = Math.abs(nextMonday.getTime() - date.getTime());

  return prevDistance <= nextDistance ? previousMonday : nextMonday;
}

function getLastMondayBefore(date: Date): Date {
  const cloned = new Date(date);
  while (cloned.getDay() !== 1) {
    cloned.setDate(cloned.getDate() - 1);
  }
  return normalizeDate(cloned);
}

function getNthWeekday(
  year: number,
  month: number,
  weekday: number,
  nth: number
): Date {
  const firstDay = new Date(year, month - 1, 1);
  const firstWeekday = firstDay.getDay();
  const offset = (weekday - firstWeekday + 7) % 7;
  const day = 1 + offset + (nth - 1) * 7;

  return normalizeDate(new Date(year, month - 1, day));
}

function getFridayBeforeNthWeekday(
  year: number,
  month: number,
  weekday: number,
  nth: number
): Date {
  const target = getNthWeekday(year, month, weekday, nth);
  return addDays(target, -3);
}

export function detectRegion(address: string): RegionalAnniversary | null {
  if (!address?.trim()) {
    return null;
  }

  const normalized = address.toLowerCase();
  for (const region of REGIONAL_ANNIVERSARIES) {
    const matched = region.keywords.find((keyword) =>
      normalized.includes(keyword.toLowerCase())
    );
    if (matched) {
      return region;
    }
  }

  return null;
}

export function calculateAnniversaryDate(
  region: RegionalAnniversary,
  year: number
): Date {
  switch (region.rule) {
    case "nearest_monday":
      return getNearestMonday(createDate(year, region.month!, region.day!));
    case "last_monday_before":
      return getLastMondayBefore(createDate(year, region.month!, region.day!));
    case "first_monday":
      return getNthWeekday(year, region.month!, region.weekday!, 1);
    case "second_monday":
      return getNthWeekday(year, region.month!, region.weekday!, 2);
    case "fourth_monday":
      return getNthWeekday(year, region.month!, region.weekday!, 4);
    case "friday_before":
      return getFridayBeforeNthWeekday(
        year,
        region.month!,
        region.weekday!,
        region.nth!
      );
    case "easter_tuesday":
      return getEasterDates(year).easterTuesday;
    case "fixed_date":
      return createDate(year, region.month!, region.day!);
    default:
      throw new Error(`Unsupported anniversary rule: ${region.rule}`);
  }
}

export function getAnniversaryForAddress(
  address: string,
  year: number
): AnniversaryCalculationResult {
  const region = detectRegion(address);
  if (!region) {
    return { region: null, date: null, formattedDate: null };
  }

  const date = calculateAnniversaryDate(region, year);
  return { region, date, formattedDate: fmt(date) };
}

export function getDetectedRegion(
  address: string,
  year: number
): DetectedRegion | null {
  const normalized = address.toLowerCase();
  const region = detectRegion(address);
  if (!region) {
    return null;
  }

  const matchedKeyword =
    region.keywords.find((keyword) =>
      normalized.includes(keyword.toLowerCase())
    ) || region.keywords[0];

  const anniversaryDate = calculateAnniversaryDate(region, year);
  return {
    id: region.id,
    name: region.name,
    matchedKeyword,
    anniversaryDate,
    formattedDate: fmt(anniversaryDate),
  };
}

export function isRegionalAnniversary(date: Date, address: string): boolean {
  const result = getAnniversaryForAddress(address, date.getFullYear());
  if (!result.date) {
    return false;
  }
  return fmt(date) === fmt(result.date);
}
