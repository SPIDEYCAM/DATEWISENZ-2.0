export interface FixedHolidayConfig {
  name: string;
  month: number;
  day: number;
  mondayised?: boolean;
}

export interface FloatingHolidayConfig {
  name: string;
  month: number;
  weekday: number;
  nth: number;
}

export const FIXED_HOLIDAYS: FixedHolidayConfig[] = [
  { name: "New Year's Day", month: 1, day: 1, mondayised: true },
  { name: "Day After New Year's Day", month: 1, day: 2, mondayised: true },
  { name: "Waitangi Day", month: 2, day: 6, mondayised: true },
  { name: "ANZAC Day", month: 4, day: 25, mondayised: true },
  { name: "Christmas Day", month: 12, day: 25, mondayised: true },
  { name: "Boxing Day", month: 12, day: 26, mondayised: true },
];

export const FLOATING_HOLIDAYS: FloatingHolidayConfig[] = [
  { name: "King's Birthday", month: 6, weekday: 1, nth: 1 },
  { name: "Labour Day", month: 10, weekday: 1, nth: 4 },
];

export const MATARIKI_DATES: Record<number, string> = {
  2024: "2024-06-28",
  2025: "2025-06-20",
  2026: "2026-07-10",
  2027: "2027-06-25",
  2028: "2028-07-14",
  2029: "2029-07-06",
  2030: "2030-06-21",
  2031: "2031-07-11",
  2032: "2032-07-02",
  2033: "2033-06-24",
  2034: "2034-07-07",
  2035: "2035-06-27",
};

export const STANDARD_XMAS_EXCLUSION = {
  startMonth: 12,
  startDay: 24,
  endMonth: 1,
  endDay: 5,
};

export const LIM_XMAS_EXCLUSION = {
  startMonth: 12,
  startDay: 24,
  endMonth: 1,
  endDay: 15,
};

export const HOLIDAY_LABELS = {
  GOOD_FRIDAY: "Good Friday",
  EASTER_MONDAY: "Easter Monday",
  MATARIKI: "Matariki",
} as const;

export const SUPPORTED_HOLIDAY_YEARS = {
  min: 2024,
  max: 2035,
};
