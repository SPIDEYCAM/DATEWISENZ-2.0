import { CalendarDays } from "lucide-react";

export function CalendarHeader() {
  return (
    <div className="flex items-start gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <CalendarDays className="size-5" />
      </div>
      <div className="flex flex-col gap-0.5">
        <h2 className="font-playfair text-lg font-normal tracking-tight text-foreground">
          Calendar
        </h2>
        <p className="text-xs leading-relaxed text-muted-foreground">
          View, pick, and manage important dates for your agreement.
        </p>
      </div>
    </div>
  );
}
