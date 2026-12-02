import { describe, expect, it } from "vitest";
import { calculateDates } from "@/domain/calculator/calculate";
import {
  applyPreset,
  createEmptyCalculator,
} from "@/domain/calculator/presets";
import { getFormattedEasterDates } from "@/domain/calculator/easter";
import { getNZPublicHolidays } from "@/domain/calculator/holidays";
import {
  BASELINE_EASTER_2026,
  BASELINE_HOLIDAYS_2027_XMAS_COLLISION,
  summarizeOutputForBaseline,
} from "./fixtures/baseline";

describe("Portable Baseline Regression Suite", () => {
  it("matches stored 2026 Easter and 2027 Christmas collision baselines", () => {
    expect(getFormattedEasterDates(2026)).toEqual(BASELINE_EASTER_2026);

    const holidays2027 = getNZPublicHolidays(2027);
    expect(
      holidays2027.get(BASELINE_HOLIDAYS_2027_XMAS_COLLISION.christmasObserved)
    ).toBe("Christmas Day");
    expect(
      holidays2027.get(BASELINE_HOLIDAYS_2027_XMAS_COLLISION.boxingDayObserved)
    ).toBe("Boxing Day");
  });

  it("matches deterministic Standard Residential + Auckland + Xmas + LIM + PreSettlement + Sunset output", () => {
    const input = applyPreset({
      current: createEmptyCalculator("property"),
      presetId: "standard-residential",
    });
    input.agreement.agreementDate = new Date(2025, 11, 18);
    input.agreement.propertyAddress = "10 Queen Street, Auckland";
    input.preSettlement = { enabled: true, value: 2 };
    input.sunset = { enabled: true, value: 6, unit: "months" };

    const summary = summarizeOutputForBaseline(calculateDates(input));
    expect(summary).toEqual({
      success: true,
      unconditionalFormatted: "2026-02-03",
      results: [
        { id: "finance", formattedDate: "2026-01-14", type: "condition" },
        { id: "building", formattedDate: "2026-01-21", type: "condition" },
        { id: "lim", formattedDate: "2026-02-03", type: "condition" },
        {
          id: "unconditional",
          formattedDate: "2026-02-03",
          type: "unconditional",
        },
        {
          id: "pre-settlement",
          formattedDate: "2026-02-16",
          type: "presettlement",
        },
        { id: "settlement", formattedDate: "2026-02-18", type: "settlement" },
        { id: "sunset", formattedDate: "2026-06-18", type: "sunset" },
      ],
      exclusionSummary: {
        total: 73,
        weekends: 36,
        publicHolidays: 13,
        christmasDays: 10,
        regionalAnniversaries: 1,
        limExclusions: 13,
      },
    });
  });
});
