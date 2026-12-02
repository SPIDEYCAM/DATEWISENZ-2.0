import { cn } from "@/lib/utils";
import type { CalendarCell, CalendarEvent, CalendarEventCategory } from "./calendarTypes";

interface CalendarDayProps {
  cell: CalendarCell;
  events: CalendarEvent[];
  isSelected: boolean;
  onSelect: (date: Date) => void;
}

const DOT_CLASSES: Record<CalendarEventCategory, string> = {
  agreement: "bg-primary",
  settlement: "bg-violet-600 dark:bg-violet-400",
  deadline: "bg-muted-foreground/70",
};

export function CalendarDay({
  cell,
  events,
  isSelected,
  onSelect,
}: CalendarDayProps) {
  const uniqueCategories = Array.from(
    new Set(events.map((event) => event.category))
  ).slice(0, 3);

  const hasSettlement = events.some((event) => event.category === "settlement");

  const eventSummary =
    events.length > 0
      ? `, ${events.length} event${events.length > 1 ? "s" : ""}`
      : "";

  return (
    <button
      type="button"
      onClick={() => onSelect(cell.date)}
      aria-label={`${cell.dateKey}${eventSummary}`}
      aria-pressed={isSelected}
      className={cn(
        "group relative flex h-10 w-full cursor-pointer flex-col items-center justify-center rounded-xl text-xs transition-all duration-150",
        cell.isCurrentMonth
          ? "text-foreground hover:bg-surface"
          : "text-muted-foreground/40 hover:bg-surface/50",
        cell.isToday &&
          !isSelected &&
          "bg-surface font-semibold text-primary hover:bg-muted",
        isSelected &&
          (hasSettlement
            ? "bg-violet-600 font-semibold text-white shadow-sm hover:bg-violet-600/90 dark:bg-violet-400 dark:text-[#141715] dark:hover:bg-violet-400/90"
            : "bg-primary font-semibold text-primary-foreground shadow-sm hover:bg-primary/90")
      )}
    >
      <span className="leading-none tabular-nums">{cell.dayNumber}</span>

      <span className="mt-1 flex h-1.5 items-center gap-0.5">
        {uniqueCategories.map((category) => (
          <span
            key={category}
            aria-hidden="true"
            className={cn(
              "size-1 rounded-full",
              isSelected
                ? hasSettlement
                  ? "bg-white/85 dark:bg-[#141715]/80"
                  : "bg-primary-foreground/85"
                : DOT_CLASSES[category]
            )}
          />
        ))}
      </span>
    </button>
  );
}
