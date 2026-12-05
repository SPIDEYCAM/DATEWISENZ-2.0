"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CalendarDay } from "./CalendarDay";
import type { CalendarCell, CalendarEvent } from "./calendarTypes";
import {
  formatMonthYear,
  MONTH_NAMES,
  WEEKDAY_LABELS,
} from "./calendarUtils";

interface CalendarGridProps {
  year: number;
  month: number;
  cells: CalendarCell[];
  eventsByDate: Map<string, CalendarEvent[]>;
  holidayDates?: Set<string>;
  rangeStartKey?: string | null;
  rangeEndKey?: string | null;
  selectedDateKey: string | null;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onMonthYearChange: (year: number, month: number) => void;
  onSelectDate: (date: Date) => void;
}

export function CalendarGrid({
  year,
  month,
  cells,
  eventsByDate,
  holidayDates,
  rangeStartKey,
  rangeEndKey,
  selectedDateKey,
  onPrevMonth,
  onNextMonth,
  onMonthYearChange,
  onSelectDate,
}: CalendarGridProps) {
  const [pickerOpen, setPickerOpen] = useState(false);

  const yearOptions = Array.from({ length: 15 }, (_, idx) => year - 5 + idx);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onPrevMonth}
          aria-label="Previous month"
          className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface/60 text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
        >
          <ChevronLeft className="size-4" />
        </button>

        <button
          type="button"
          onClick={() => setPickerOpen((prev) => !prev)}
          aria-expanded={pickerOpen}
          className="cursor-pointer rounded-lg px-2.5 py-1 text-sm font-semibold tracking-tight text-foreground transition-colors hover:bg-surface"
        >
          {formatMonthYear(year, month)}
        </button>

        <button
          type="button"
          onClick={onNextMonth}
          aria-label="Next month"
          className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface/60 text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      {pickerOpen && (
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-surface/60 p-2.5">
          <select
            aria-label="Select month"
            value={month}
            onChange={(e) => {
              onMonthYearChange(year, Number(e.target.value));
              setPickerOpen(false);
            }}
            className="h-8 rounded-lg border border-border bg-card px-2 text-xs text-foreground"
          >
            {MONTH_NAMES.map((name, idx) => (
              <option key={name} value={idx}>
                {name}
              </option>
            ))}
          </select>

          <select
            aria-label="Select year"
            value={year}
            onChange={(e) => {
              onMonthYearChange(Number(e.target.value), month);
              setPickerOpen(false);
            }}
            className="h-8 rounded-lg border border-border bg-card px-2 text-xs font-mono text-foreground"
          >
            {yearOptions.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAY_LABELS.map((day) => (
          <div
            key={day}
            className={cn(
              "py-1 text-[11px] font-medium text-muted-foreground"
            )}
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-[3px]">
        {cells.map((cell) => {
          const isInRange =
            Boolean(rangeStartKey && rangeEndKey) &&
            cell.dateKey >= rangeStartKey! &&
            cell.dateKey <= rangeEndKey!;

          return (
            <CalendarDay
              key={cell.dateKey}
              cell={cell}
              events={eventsByDate.get(cell.dateKey) ?? []}
              isSelected={selectedDateKey === cell.dateKey}
              isHoliday={holidayDates?.has(cell.dateKey) ?? false}
              isInRange={isInRange}
              onSelect={onSelectDate}
            />
          );
        })}
      </div>
    </div>
  );
}
