import {
  FIXED_HOLIDAYS,
  FLOATING_HOLIDAYS,
  HOLIDAY_LABELS,
  MATARIKI_DATES,
} from "@/domain/constants/holidays";
import type {
  HolidayMap,
  HolidaySet,
  PublicHoliday,
} from "@/domain/types/holiday";
import {
  addDays,
  fmt,
  isSaturday,
  isSunday,
  normalizeDate,
} from "./dateFormatting";
import { getEasterDates } from "./easter";

function createDate(year: number, month: number, day: number): Date {
  return normalizeDate(new Date(year, month - 1, day));
}

function getNthWeekdayOfMonth(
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

function applyMondayisation(holiday: Date): Date {
  if (isSaturday(holiday)) {
    return addDays(holiday, 2);
  }
  if (isSunday(holiday)) {
    return addDays(holiday, 1);
  }
  return holiday;
}

function getObservedXmasDates(year: number): PublicHoliday[] {
  const christmas = createDate(year, 12, 25);
  const boxingDay = createDate(year, 12, 26);
  const results: PublicHoliday[] = [];

  if (isSaturday(christmas) && isSunday(boxingDay)) {
    results.push({
      name: "Christmas Day",
      actualDate: christmas,
      observedDate: addDays(christmas, 2),
      mondayised: true,
    });
    results.push({
      name: "Boxing Day",
      actualDate: boxingDay,
      observedDate: addDays(boxingDay, 2),
      mondayised: true,
    });
    return results;
  }

  const observedXmas = applyMondayisation(christmas);
  results.push({
    name: "Christmas Day",
    actualDate: christmas,
    observedDate: observedXmas,
    mondayised: fmt(christmas) !== fmt(observedXmas),
  });

  const observedBoxing = applyMondayisation(boxingDay);
  results.push({
    name: "Boxing Day",
    actualDate: boxingDay,
    observedDate: observedBoxing,
    mondayised: fmt(boxingDay) !== fmt(observedBoxing),
  });

  return results;
}

export function getNZPublicHolidays(year: number): HolidayMap {
  const holidays: HolidayMap = new Map();

  FIXED_HOLIDAYS.forEach((holiday) => {
    if (holiday.name === "Christmas Day" || holiday.name === "Boxing Day") {
      return;
    }
    const actualDate = createDate(year, holiday.month, holiday.day);
    const observedDate = holiday.mondayised
      ? applyMondayisation(actualDate)
      : actualDate;
    holidays.set(fmt(observedDate), holiday.name);
  });

  const xmasHolidays = getObservedXmasDates(year);
  xmasHolidays.forEach((holiday) => {
    holidays.set(fmt(holiday.observedDate), holiday.name);
  });

  const easter = getEasterDates(year);
  holidays.set(fmt(easter.goodFriday), HOLIDAY_LABELS.GOOD_FRIDAY);
  holidays.set(fmt(easter.easterMonday), HOLIDAY_LABELS.EASTER_MONDAY);

  FLOATING_HOLIDAYS.forEach((holiday) => {
    const date = getNthWeekdayOfMonth(
      year,
      holiday.month,
      holiday.weekday,
      holiday.nth
    );
    holidays.set(fmt(date), holiday.name);
  });

  const matariki = MATARIKI_DATES[year];
  if (matariki) {
    holidays.set(matariki, HOLIDAY_LABELS.MATARIKI);
  }

  return holidays;
}

export function getNZHolidaySet(year: number): HolidaySet {
  return new Set(Array.from(getNZPublicHolidays(year).keys()));
}

export function isPublicHoliday(date: Date): boolean {
  const holidays = getNZHolidaySet(date.getFullYear());
  return holidays.has(fmt(date));
}

export function getHolidayName(date: Date): string | null {
  const holidays = getNZPublicHolidays(date.getFullYear());
  return holidays.get(fmt(date)) || null;
}
