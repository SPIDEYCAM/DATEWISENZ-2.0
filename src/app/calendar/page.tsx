import type { Metadata } from "next";
import { WorkingDayStrip } from "@/components/calendar";

export const metadata: Metadata = {
  title: "Working-Day Calendar Strip",
  description:
    "Interactive visual representation of New Zealand working-day calculations, skipped weekends, public holidays, and regional anniversaries.",
};

export default function CalendarPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <WorkingDayStrip />
    </div>
  );
}
