"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import type { CalendarEvent } from "./calendarTypes";
import { UpcomingEvent } from "./UpcomingEvent";

interface UpcomingDatesProps {
  events: CalendarEvent[];
  selectedDateKey: string | null;
  onSelectEvent: (event: CalendarEvent) => void;
}

const DEFAULT_VISIBLE_COUNT = 3;

export function UpcomingDates({
  events,
  selectedDateKey,
  onSelectEvent,
}: UpcomingDatesProps) {
  const [showAll, setShowAll] = useState(false);

  const hasMore = events.length > DEFAULT_VISIBLE_COUNT;

  const topEvents = showAll ? events : events.slice(0, DEFAULT_VISIBLE_COUNT);
  const topIds = new Set(topEvents.map((event) => event.id));

  const trailingSettlements = showAll
    ? []
    : events.filter(
        (event) => event.category === "settlement" && !topIds.has(event.id)
      );

  const firstTrailingIndex =
    trailingSettlements.length > 0
      ? events.findIndex((event) => event.id === trailingSettlements[0].id)
      : -1;

  const hasHiddenBetween =
    !showAll &&
    hasMore &&
    (trailingSettlements.length === 0 ||
      firstTrailingIndex > DEFAULT_VISIBLE_COUNT);

  return (
    <section
      aria-label="Upcoming Dates"
      className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-semibold tracking-tight text-foreground">
          Upcoming Dates
        </h3>

        {hasMore && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="cursor-pointer text-[11px] font-medium text-primary transition-opacity hover:opacity-80"
          >
            {showAll ? "Show less" : "View all →"}
          </button>
        )}
      </div>

      {events.length === 0 ? (
        <div className="flex items-center gap-2.5 rounded-xl border border-dashed border-border bg-surface/40 px-3 py-4 text-xs text-muted-foreground">
          <CalendarDays className="size-4 shrink-0 text-muted-foreground/70" />
          <span>
            Pick an agreement date or calculate deadlines to see upcoming dates.
          </span>
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          {topEvents.map((event) => (
            <UpcomingEvent
              key={event.id}
              event={event}
              isSelected={selectedDateKey === event.dateKey}
              onSelect={onSelectEvent}
            />
          ))}

          {hasHiddenBetween && (
            <div
              aria-hidden="true"
              className="flex flex-col items-center gap-1 py-1.5"
            >
              <span className="size-1 rounded-full bg-muted-foreground/45" />
              <span className="size-1 rounded-full bg-muted-foreground/45" />
              <span className="size-1 rounded-full bg-muted-foreground/45" />
            </div>
          )}

          {trailingSettlements.map((event) => (
            <UpcomingEvent
              key={event.id}
              event={event}
              isSelected={selectedDateKey === event.dateKey}
              onSelect={onSelectEvent}
            />
          ))}
        </div>
      )}
    </section>
  );
}
