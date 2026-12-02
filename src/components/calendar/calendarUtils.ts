import { fmt } from "@/domain/calculator/dateFormatting";
import type { CalculationMode } from "@/domain/types/calculator";
import type { CalcResult, CalculationOutput } from "@/domain/types/result";
import type {
  CalendarCell,
  CalendarEvent,
  CalendarEventCategory,
} from "./calendarTypes";

export const WEEKDAY_LABELS = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
] as const;

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function formatMonthYear(year: number, month: number): string {
  return `${MONTH_NAMES[month]} ${year}`;
}

/**
 * Builds a Monday-first calendar grid (35 or 42 cells) for the given year and 0-indexed month.
 */
export function buildCalendarGrid(
  year: number,
  month: number,
  todayKey: string
): CalendarCell[] {
  const firstOfMonth = new Date(year, month, 1);
  // Convert JS Sunday=0..Saturday=6 to Monday=0..Sunday=6
  const startOffset = (firstOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = startOffset + daysInMonth > 35 ? 42 : 35;

  const cells: CalendarCell[] = [];
  for (let i = 0; i < totalCells; i++) {
    const dayOffset = i - startOffset + 1;
    const date = new Date(year, month, dayOffset);
    const dateKey = fmt(date);
    cells.push({
      date,
      dateKey,
      dayNumber: date.getDate(),
      isCurrentMonth: date.getMonth() === month && date.getFullYear() === year,
      isToday: Boolean(todayKey) && dateKey === todayKey,
    });
  }

  return cells;
}

function mapResultCategory(type: CalcResult["type"]): CalendarEventCategory {
  if (type === "settlement") {
    return "settlement";
  }
  return "deadline";
}

/**
 * Converts the current agreement date and calculated results into sorted calendar events.
 */
export function buildCalendarEvents(
  agreementDate: Date | null,
  mode: CalculationMode,
  output: CalculationOutput | null
): CalendarEvent[] {
  const events: CalendarEvent[] = [];

  if (agreementDate && !Number.isNaN(agreementDate.getTime())) {
    events.push({
      id: "agreement-date",
      dateKey: fmt(agreementDate),
      date: agreementDate,
      title: "Agreement Date",
      description:
        mode === "property"
          ? "Property sale agreement"
          : "Business sale agreement",
      category: "agreement",
    });
  }

  if (output?.results?.length) {
    for (const result of output.results) {
      if (!result.date || Number.isNaN(result.date.getTime())) {
        continue;
      }
      events.push({
        id: result.id,
        dateKey: result.formattedDate || fmt(result.date),
        date: result.date,
        title: result.label,
        description: result.subLabel || result.displayDate,
        category: mapResultCategory(result.type),
        clause: result.clause,
      });
    }
  }

  return events.sort((a, b) => a.date.getTime() - b.date.getTime());
}

export function groupEventsByDate(
  events: CalendarEvent[]
): Map<string, CalendarEvent[]> {
  const map = new Map<string, CalendarEvent[]>();
  for (const event of events) {
    const list = map.get(event.dateKey);
    if (list) {
      list.push(event);
    } else {
      map.set(event.dateKey, [event]);
    }
  }
  return map;
}
