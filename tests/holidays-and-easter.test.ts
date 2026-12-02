import { describe, expect, it } from "vitest";
import { getEasterDates, getFormattedEasterDates } from "@/domain/calculator/easter";
import {
  getHolidayName,
  getNZPublicHolidays,
  isPublicHoliday,
} from "@/domain/calculator/holidays";
import {
  calculateAnniversaryDate,
  detectRegion,
  getDetectedRegion,
} from "@/domain/calculator/anniversary";
import { REGIONAL_ANNIVERSARIES } from "@/domain/constants/regions";
import { fmt } from "@/domain/calculator/dateFormatting";

describe("Easter & NZ Public Holidays", () => {
  it("calculates Easter dates accurately for 2025–2027", () => {
    expect(getFormattedEasterDates(2025)).toEqual({
      goodFriday: "2025-04-18",
      easterSunday: "2025-04-20",
      easterMonday: "2025-04-21",
      easterTuesday: "2025-04-22",
    });

    expect(getFormattedEasterDates(2026)).toEqual({
      goodFriday: "2026-04-03",
      easterSunday: "2026-04-05",
      easterMonday: "2026-04-06",
      easterTuesday: "2026-04-07",
    });

    expect(getEasterDates(2027).goodFriday.getDay()).toBe(5);
  });

  it("applies Mondayisation and Christmas/Boxing Day collision rules", () => {
    // 2027: Dec 25 is Saturday -> observed Mon Dec 27; Dec 26 is Sunday -> observed Tue Dec 28
    const holidays2027 = getNZPublicHolidays(2027);
    expect(holidays2027.get("2027-12-27")).toBe("Christmas Day");
    expect(holidays2027.get("2027-12-28")).toBe("Boxing Day");

    // 2026: Waitangi Day (Feb 6) is Friday (not Mondayised), ANZAC Day (Apr 25) is Saturday -> Mon Apr 27
    const holidays2026 = getNZPublicHolidays(2026);
    expect(holidays2026.get("2026-02-06")).toBe("Waitangi Day");
    expect(holidays2026.get("2026-04-27")).toBe("ANZAC Day");
    expect(holidays2026.get("2026-06-01")).toBe("King's Birthday");
    expect(holidays2026.get("2026-10-26")).toBe("Labour Day");
    expect(holidays2026.get("2026-07-10")).toBe("Matariki");

    expect(isPublicHoliday(new Date(2026, 6, 10))).toBe(true);
    expect(getHolidayName(new Date(2026, 6, 10))).toBe("Matariki");
  });

  it("detects all 16 NZ regions and calculates anniversary dates", () => {
    expect(REGIONAL_ANNIVERSARIES).toHaveLength(16);

    const akl = getDetectedRegion("123 Queen Street, Auckland", 2026);
    expect(akl?.id).toBe("auckland");
    expect(akl?.formattedDate).toBe("2026-01-26");

    const wlg = getDetectedRegion("45 Lambton Quay, Wellington", 2026);
    expect(wlg?.id).toBe("wellington");
    expect(wlg?.formattedDate).toBe("2026-01-19");

    const chc = getDetectedRegion("100 Colombo Street, Christchurch", 2026);
    expect(chc?.id).toBe("canterbury");
    expect(chc?.anniversaryDate.getDay()).toBe(5); // Friday

    const sth = detectRegion("10 Tay Street, Invercargill");
    expect(sth?.id).toBe("southland");
    expect(fmt(calculateAnniversaryDate(sth!, 2026))).toBe("2026-04-07");

    expect(detectRegion("")).toBeNull();
  });
});
