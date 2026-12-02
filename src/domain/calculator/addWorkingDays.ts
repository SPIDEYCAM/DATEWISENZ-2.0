import type { SkippedDay } from "@/domain/types/holiday";
import {
  addDays,
  fmt,
  isWeekend,
  isXmasPeriod,
  normalizeDate,
} from "./dateFormatting";
import { getHolidayName, isPublicHoliday } from "./holidays";
import { getAnniversaryForAddress } from "./anniversary";

export interface WorkingDaysInput {
  startDate: Date;
  workingDays: number;
  address?: string;
  isLIM?: boolean;
  excludeStartDate?: boolean;
}

export interface WorkingDaysResult {
  resultDate: Date;
  formattedDate: string;
  skippedDays: SkippedDay[];
  countedDays: number;
}

export type AddWorkingDaysInput = WorkingDaysInput;
export type AddWorkingDaysResult = WorkingDaysResult;

export function stepWorkingDays(
  direction: 1 | -1,
  {
    startDate,
    workingDays,
    address,
    isLIM = false,
    excludeStartDate = true,
  }: WorkingDaysInput
): WorkingDaysResult {
  let current = normalizeDate(startDate);
  const skippedDays: SkippedDay[] = [];
  let counted = 0;

  if (excludeStartDate) {
    current = addDays(current, direction);
  }

  while (counted < workingDays) {
    const iso = fmt(current);

    if (isWeekend(current)) {
      skippedDays.push({ date: iso, reason: "Weekend" });
      current = addDays(current, direction);
      continue;
    }

    if (isPublicHoliday(current)) {
      skippedDays.push({
        date: iso,
        reason: "Public Holiday",
        description: getHolidayName(current) || undefined,
      });
      current = addDays(current, direction);
      continue;
    }

    if (address) {
      const anniversary = getAnniversaryForAddress(
        address,
        current.getFullYear()
      );
      if (anniversary.date && fmt(anniversary.date) === iso) {
        skippedDays.push({
          date: iso,
          reason: "Regional Anniversary",
          description: anniversary.region?.name,
        });
        current = addDays(current, direction);
        continue;
      }
    }

    if (isXmasPeriod(current, isLIM)) {
      skippedDays.push({
        date: iso,
        reason: isLIM ? "LIM Exclusion" : "Christmas Exclusion",
        description: isLIM
          ? "24 Dec → 15 Jan exclusion"
          : "24 Dec → 5 Jan exclusion",
      });
      current = addDays(current, direction);
      continue;
    }

    counted++;
    if (counted === workingDays) {
      break;
    }

    current = addDays(current, direction);
  }

  return {
    resultDate: current,
    formattedDate: fmt(current),
    skippedDays,
    countedDays: counted,
  };
}

export function addWorkingDays(
  input: AddWorkingDaysInput
): AddWorkingDaysResult {
  return stepWorkingDays(1, input);
}
