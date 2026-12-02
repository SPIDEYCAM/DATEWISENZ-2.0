import { describe, expect, it } from "vitest";
import { addWorkingDays } from "@/domain/calculator/addWorkingDays";
import { subtractWorkingDays } from "@/domain/calculator/subtractWorkingDays";
import { addCalendarUnits } from "@/domain/calculator/addCalendarUnits";

describe("Working Days & Calendar Units Engines", () => {
  it("adds working days excluding weekends, public holidays, and regional anniversaries", () => {
    // 2026-01-23 (Friday) + 2 working days in Auckland:
    // Skips Jan 24 (Sat), Jan 25 (Sun), Jan 26 (Auckland Anniversary) -> Jan 27 (day 1), Jan 28 (day 2)
    const result = addWorkingDays({
      startDate: new Date(2026, 0, 23),
      workingDays: 2,
      address: "10 Queen Street, Auckland",
    });

    expect(result.formattedDate).toBe("2026-01-28");
    expect(result.countedDays).toBe(2);
    expect(result.skippedDays.map((s) => s.reason)).toEqual([
      "Weekend",
      "Weekend",
      "Regional Anniversary",
    ]);
  });

  it("applies standard Christmas exclusion (24 Dec -> 5 Jan) vs LIM exclusion (24 Dec -> 15 Jan)", () => {
    const start = new Date(2025, 11, 22); // Mon 22 Dec 2025

    const standard = addWorkingDays({
      startDate: start,
      workingDays: 2,
      isLIM: false,
    });
    // Dec 23 = wd 1, Dec 24..Jan 5 excluded, Jan 6 = wd 2
    expect(standard.formattedDate).toBe("2026-01-06");

    const lim = addWorkingDays({
      startDate: start,
      workingDays: 2,
      isLIM: true,
    });
    // Dec 23 = wd 1, Dec 24..Jan 15 excluded, Jan 16 = wd 2
    expect(lim.formattedDate).toBe("2026-01-16");
  });

  it("subtracts working days for pre-settlement inspections", () => {
    // 2026-01-28 (Wed) - 2 wd in Auckland:
    // Jan 27 (wd 1), skips Jan 26 (Auckland Anniversary), Jan 25 (Sun), Jan 24 (Sat), Jan 23 (wd 2)
    const result = subtractWorkingDays({
      startDate: new Date(2026, 0, 28),
      workingDays: 2,
      address: "10 Queen Street, Auckland",
    });

    expect(result.formattedDate).toBe("2026-01-23");
    expect(result.countedDays).toBe(2);
  });

  it("adds calendar units with safe month-end clamping", () => {
    const jan31 = new Date(2026, 0, 31);
    expect(
      addCalendarUnits({ startDate: jan31, value: 1, unit: "months" })
        .formattedDate
    ).toBe("2026-02-28");

    expect(
      addCalendarUnits({ startDate: jan31, value: 2, unit: "weeks" })
        .formattedDate
    ).toBe("2026-02-14");

    expect(
      addCalendarUnits({ startDate: jan31, value: 1, unit: "years" })
        .formattedDate
    ).toBe("2027-01-31");
  });
});
