"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { fmt, shortDate } from "@/domain/calculator/dateFormatting";
import { getNZPublicHolidays } from "@/domain/calculator/holidays";
import type { CalculationMode } from "@/domain/types/calculator";
import type { CalculationOutput } from "@/domain/types/result";
import { CalendarGrid } from "./CalendarGrid";
import { CalendarHeader } from "./CalendarHeader";
import type { CalendarEvent } from "./calendarTypes";
import {
  buildCalendarEvents,
  buildCalendarGrid,
  groupEventsByDate,
} from "./calendarUtils";
import { EventLegend } from "./EventLegend";
import { UpcomingDates } from "./UpcomingDates";

interface CalendarPanelProps {
  agreementDate: Date | null;
  mode: CalculationMode;
  output: CalculationOutput | null;
  onSelectAgreementDate?: (date: Date) => void;
}

const emptySubscribe = () => () => { };

function getInitialMonthYear(agreementDate: Date | null): {
  year: number;
  month: number;
} {
  const base = agreementDate ?? new Date();
  return { year: base.getFullYear(), month: base.getMonth() };
}

export function CalendarPanel({
  agreementDate,
  mode,
  output,
  onSelectAgreementDate,
}: CalendarPanelProps) {
  const todayKey = useSyncExternalStore(
    emptySubscribe,
    () => fmt(new Date()),
    () => ""
  );

  const [view, setView] = useState<{ year: number; month: number }>(() =>
    getInitialMonthYear(agreementDate)
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const selectedDateKey = selectedDate ? fmt(selectedDate) : null;
  const agreementDateKey = agreementDate ? fmt(agreementDate) : null;

  const events = useMemo(
    () => buildCalendarEvents(agreementDate, mode, output),
    [agreementDate, mode, output]
  );

  const eventsByDate = useMemo(() => groupEventsByDate(events), [events]);

  const cells = useMemo(
    () => buildCalendarGrid(view.year, view.month, todayKey),
    [view.year, view.month, todayKey]
  );

  const holidayDates = useMemo(() => {
    const map = getNZPublicHolidays(view.year);
    return new Set(map.keys());
  }, [view.year]);

  const settlementEvent = events.find((e) => e.category === "settlement");
  const rangeEndKey =
    settlementEvent?.dateKey ??
    (events.length > 0 ? events[events.length - 1].dateKey : null);

  const selectedEvents = selectedDateKey
    ? eventsByDate.get(selectedDateKey) ?? []
    : [];

  function handlePrevMonth() {
    setView((prev) =>
      prev.month === 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: prev.month - 1 }
    );
  }

  function handleNextMonth() {
    setView((prev) =>
      prev.month === 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: prev.month + 1 }
    );
  }

  function handleMonthYearChange(year: number, month: number) {
    setView({ year, month });
  }

  function handleSelectDate(date: Date) {
    setSelectedDate(date);
    if (date.getFullYear() !== view.year || date.getMonth() !== view.month) {
      setView({ year: date.getFullYear(), month: date.getMonth() });
    }
  }

  function handleSelectEvent(event: CalendarEvent) {
    setSelectedDate(event.date);
    setView({
      year: event.date.getFullYear(),
      month: event.date.getMonth(),
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <section
        aria-label="Interactive Agreement Calendar"
        className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4"
      >
        <CalendarHeader />

        <CalendarGrid
          year={view.year}
          month={view.month}
          cells={cells}
          eventsByDate={eventsByDate}
          holidayDates={holidayDates}
          rangeStartKey={agreementDateKey}
          rangeEndKey={rangeEndKey}
          selectedDateKey={selectedDateKey}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onMonthYearChange={handleMonthYearChange}
          onSelectDate={handleSelectDate}
        />

        {selectedDate && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-surface px-3.5 py-2.5 text-xs">
            <div className="flex flex-col">
              <span className="font-medium text-foreground">
                {shortDate(selectedDate)}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {selectedEvents.length > 0
                  ? selectedEvents.map((e) => e.title).join(" · ")
                  : "No scheduled events"}
              </span>
            </div>

            {onSelectAgreementDate && selectedDateKey !== agreementDateKey && (
              <button
                type="button"
                onClick={() => onSelectAgreementDate(selectedDate)}
                className="cursor-pointer rounded-lg bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Use as Agreement Date
              </button>
            )}
          </div>
        )}

        <EventLegend />
      </section>

      <UpcomingDates
        events={events}
        selectedDateKey={selectedDateKey}
        onSelectEvent={handleSelectEvent}
      />
    </div>
  );
}
