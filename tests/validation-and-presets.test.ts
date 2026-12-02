import { describe, expect, it } from "vitest";
import { calculateDates } from "@/domain/calculator/calculate";
import { fmt, parseLocalDate } from "@/domain/calculator/dateFormatting";
import {
  applyPreset,
  createEmptyCalculator,
  getPresetsByMode,
} from "@/domain/calculator/presets";
import { validateCalculatorInput } from "@/domain/validation/validation";

describe("Validation & Presets", () => {
  it("validates required agreement date and numeric bounds", () => {
    const empty = createEmptyCalculator("property");
    const errors = validateCalculatorInput(empty);
    expect(errors.map((e) => e.field)).toContain("agreementDate");

    const invalid = {
      ...empty,
      agreement: {
        agreementDate: new Date(2026, 2, 2),
        propertyAddress: "ab", // too short (< 3)
      },
      selectedConditions: [
        {
          conditionId: "finance",
          enabled: true,
          value: -1,
          unit: "wd" as const,
          baseDate: "agreement" as const,
        },
      ],
      settlement: {
        enabled: true,
        value: 0,
        type: "wd_unconditional" as const,
      },
      sunset: { enabled: true, value: 0, unit: "months" as const },
      restraint: { enabled: true, value: 0, unit: "years" as const },
      preSettlement: { enabled: true, value: -1 },
    };

    const fieldErrors = validateCalculatorInput(invalid).map((e) => e.field);
    expect(fieldErrors).toEqual(
      expect.arrayContaining([
        "address",
        "selectedCondition.0",
        "settlement",
        "preSettlement",
        "sunset",
        "restraint",
      ])
    );
  });

  it("applies property and business presets accurately", () => {
    expect(getPresetsByMode("property")).toHaveLength(5);
    expect(getPresetsByMode("business")).toHaveLength(3);

    const base = createEmptyCalculator("property");
    const applied = applyPreset({
      current: base,
      presetId: "standard-residential",
    });

    expect(applied.selectedConditions.map((c) => c.conditionId)).toEqual([
      "finance",
      "lim",
      "building",
    ]);
    expect(applied.settlement).toEqual({
      enabled: true,
      value: 10,
      type: "wd_unconditional",
    });
  });

  it("preserves calendar dates across local date parsing and formatting without UTC shift", () => {
    const samples = ["2026-01-01", "2026-05-11", "2026-12-31"];
    for (const raw of samples) {
      const parsed = parseLocalDate(raw);
      expect(parsed).not.toBeNull();
      expect(fmt(parsed!)).toBe(raw);
      expect(parsed!.getHours()).toBe(0);
    }

    expect(parseLocalDate("")).toBeNull();
    expect(parseLocalDate("2026-02-30")).toBeNull();
    expect(parseLocalDate("invalid")).toBeNull();

    const fromParsed = applyPreset({
      current: createEmptyCalculator("property"),
      presetId: "standard-residential",
    });
    fromParsed.agreement.agreementDate = parseLocalDate("2026-05-11");

    const fromLocal = applyPreset({
      current: createEmptyCalculator("property"),
      presetId: "standard-residential",
    });
    fromLocal.agreement.agreementDate = new Date(2026, 4, 11);

    expect(calculateDates(fromParsed)).toEqual(calculateDates(fromLocal));
  });

  it("returns an accessible validation error when calculating without an agreement date", () => {
    const empty = createEmptyCalculator("property");
    const output = calculateDates(empty);

    expect(output.errors).toEqual(["Agreement date is required."]);
    expect(output.results).toEqual([]);
    expect(output.workings).toEqual([]);
  });
});
