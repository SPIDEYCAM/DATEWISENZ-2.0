import { CalendarCheck2, Clock3, Landmark } from "lucide-react";
import { shortDate } from "@/domain/calculator/dateFormatting";
import { cn } from "@/lib/utils";
import type { CalendarEvent, CalendarEventCategory } from "./calendarTypes";

interface UpcomingEventProps {
  event: CalendarEvent;
  isSelected?: boolean;
  onSelect: (event: CalendarEvent) => void;
}

const ICON_CONTAINER_CLASSES: Record<CalendarEventCategory, string> = {
  agreement: "bg-primary text-primary-foreground",
  settlement:
    "bg-violet-600 text-white dark:bg-violet-400 dark:text-[#141715]",
  deadline: "bg-muted text-foreground",
};

const DATE_BADGE_CLASSES: Record<CalendarEventCategory, string> = {
  agreement: "bg-primary text-primary-foreground",
  settlement:
    "bg-violet-600 text-white dark:bg-violet-400 dark:text-[#141715]",
  deadline: "bg-muted text-foreground",
};

function renderEventIcon(category: CalendarEventCategory) {
  switch (category) {
    case "agreement":
      return <CalendarCheck2 className="size-4" />;
    case "settlement":
      return <Landmark className="size-4" />;
    default:
      return <Clock3 className="size-4" />;
  }
}

export function UpcomingEvent({
  event,
  isSelected = false,
  onSelect,
}: UpcomingEventProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
        isSelected ? "bg-surface" : "hover:bg-surface/70"
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <div
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-lg",
            ICON_CONTAINER_CLASSES[event.category]
          )}
        >
          {renderEventIcon(event.category)}
        </div>

        <div className="flex min-w-0 flex-col">
          <span className="truncate text-xs font-medium text-foreground">
            {event.title}
          </span>
          <span className="truncate text-[11px] text-muted-foreground">
            {event.description}
          </span>
        </div>
      </div>

      <span
        className={cn(
          "shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap",
          DATE_BADGE_CLASSES[event.category]
        )}
      >
        {shortDate(event.date)}
      </span>
    </button>
  );
}
