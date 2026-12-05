import { isWeekend } from "@/domain/calculator/dateFormatting";
import { cn } from "@/lib/utils";
import type { CalendarCell, CalendarEvent, CalendarEventCategory } from "./calendarTypes";

interface CalendarDayProps {
  cell: CalendarCell;
  events: CalendarEvent[];
  isSelected: boolean;
  isHoliday?: boolean;
  isInRange?: boolean;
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
  isHoliday = false,
  isInRange = false,
  onSelect,
}: CalendarDayProps) {
  const uniqueCategories = Array.from(
    new Set(events.map((event) => event.category))
  ).slice(0, 3);

  const hasAgreement = events.some((event) => event.category === "agreement");
  const hasSettlement = events.some((event) => event.category === "settlement");
  const weekend = isWeekend(cell.date);
  const isOff = cell.isCurrentMonth && weekend && !isHoliday;
  const isActiveWorkingDay =
    cell.isCurrentMonth && isInRange && !weekend && !isHoliday;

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
      style={
        !isSelected && !hasSettlement && !hasAgreement && isHoliday && cell.isCurrentMonth
          ? {
              backgroundImage:
                "repeating-linear-gradient(135deg, var(--primary) 0 2px, transparent 2px 6px)",
            }
          : undefined
      }
      className={cn(
        "group relative flex h-11 w-full cursor-pointer flex-col items-center justify-end pb-1.5 text-[11px] transition-all duration-150",
        cell.isCurrentMonth
          ? "bg-foreground/[0.08] text-foreground hover:bg-foreground/[0.14]"
          : "bg-transparent text-muted-foreground/35 hover:bg-surface/40",
        isOff &&
          !isSelected &&
          "bg-transparent text-muted-foreground shadow-[inset_0_-1px_0_currentColor] hover:bg-surface/40",
        isActiveWorkingDay &&
          !isSelected &&
          !hasSettlement &&
          !hasAgreement &&
          "bg-foreground text-background hover:bg-foreground/90",
        hasAgreement &&
          !isSelected &&
          "bg-primary font-semibold text-primary-foreground",
        hasSettlement &&
          !isSelected &&
          "bg-violet-600 font-semibold text-white dark:bg-violet-400 dark:text-[#141715]",
        cell.isToday &&
          !isSelected &&
          !hasAgreement &&
          !hasSettlement &&
          !isActiveWorkingDay &&
          "bg-foreground/20 font-semibold text-foreground",
        isSelected &&
          (hasSettlement
            ? "bg-violet-600 font-semibold text-white shadow-sm ring-1 ring-violet-600 dark:bg-violet-400 dark:text-[#141715] dark:ring-violet-400"
            : "bg-primary font-semibold text-primary-foreground shadow-sm ring-1 ring-primary")
      )}
    >
      <span
        className={cn(
          "leading-none tabular-nums",
          (hasSettlement || hasAgreement || isSelected) && "text-sm font-semibold",
          !isSelected &&
            !hasSettlement &&
            !hasAgreement &&
            isHoliday &&
            cell.isCurrentMonth &&
            "bg-card px-1 text-foreground"
        )}
      >
        {cell.dayNumber}
      </span>

      <span className="mt-1 flex h-1 items-center gap-0.5">
        {uniqueCategories.map((category) => (
          <span
            key={category}
            aria-hidden="true"
            className={cn(
              "size-1 rounded-full",
              isSelected || hasSettlement || hasAgreement
                ? hasSettlement
                  ? "bg-white/85 dark:bg-[#141715]/80"
                  : "bg-primary-foreground/85"
                : isActiveWorkingDay
                  ? "bg-background/80"
                  : DOT_CLASSES[category]
            )}
          />
        ))}
      </span>
    </button>
  );
}
