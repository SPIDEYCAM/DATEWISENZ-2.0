export type CalendarEventCategory = "agreement" | "settlement" | "deadline";

export interface CalendarEvent {
  id: string;
  dateKey: string;
  date: Date;
  title: string;
  description: string;
  category: CalendarEventCategory;
  clause?: string;
}

export interface CalendarCell {
  date: Date;
  dateKey: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
}
