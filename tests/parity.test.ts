import fs from "fs";
import { describe, expect, it } from "vitest";

// Original DATEWISENZ modules (read-only reference)
import { calculateDates as origCalculateDates } from "C:/Users/Vedant/DATEWISENZ/lib/calculator/calculate";
import {
  applyPreset as origApplyPreset,
  createEmptyCalculator as origCreateEmptyCalculator,
} from "C:/Users/Vedant/DATEWISENZ/lib/calculator/presets";
import { getNZPublicHolidays as origGetNZPublicHolidays } from "C:/Users/Vedant/DATEWISENZ/lib/calculator/holidays";
import { getEasterDates as origGetEasterDates } from "C:/Users/Vedant/DATEWISENZ/lib/calculator/easter";
import {
  calculateAnniversaryDate as origCalculateAnniversaryDate,
  getDetectedRegion as origGetDetectedRegion,
} from "C:/Users/Vedant/DATEWISENZ/lib/calculator/anniversary";
import { addWorkingDays as origAddWorkingDays } from "C:/Users/Vedant/DATEWISENZ/lib/calculator/addWorkingDays";
import { subtractWorkingDays as origSubtractWorkingDays } from "C:/Users/Vedant/DATEWISENZ/lib/calculator/subtractWorkingDays";
import { addCalendarUnits as origAddCalendarUnits } from "C:/Users/Vedant/DATEWISENZ/lib/calculator/addCalendarUnits";
import { validateCalculatorInput as origValidateCalculatorInput } from "C:/Users/Vedant/DATEWISENZ/lib/calculator/validation";
import { REGIONAL_ANNIVERSARIES as ORIG_REGIONS } from "C:/Users/Vedant/DATEWISENZ/constants/calculator/regions";

// New DATEWIZE-2.0 modules
import { calculateDates as newCalculateDates } from "@/domain/calculator/calculate";
import {
  applyPreset as newApplyPreset,
  createEmptyCalculator as newCreateEmptyCalculator,
} from "@/domain/calculator/presets";
import { getNZPublicHolidays as newGetNZPublicHolidays } from "@/domain/calculator/holidays";
import { getEasterDates as newGetEasterDates } from "@/domain/calculator/easter";
import {
  calculateAnniversaryDate as newCalculateAnniversaryDate,
  getDetectedRegion as newGetDetectedRegion,
} from "@/domain/calculator/anniversary";
import { addWorkingDays as newAddWorkingDays } from "@/domain/calculator/addWorkingDays";
import { subtractWorkingDays as newSubtractWorkingDays } from "@/domain/calculator/subtractWorkingDays";
import { addCalendarUnits as newAddCalendarUnits } from "@/domain/calculator/addCalendarUnits";
import { validateCalculatorInput as newValidateCalculatorInput } from "@/domain/validation/validation";
import { REGIONAL_ANNIVERSARIES as NEW_REGIONS } from "@/domain/constants/regions";

const HAS_ORIGINAL_PROJECT = fs.existsSync("C:/Users/Vedant/DATEWISENZ");

describe.skipIf(!HAS_ORIGINAL_PROJECT)(
  "Original DATEWISENZ vs DATEWIZE-2.0 Parity",
  () => {
  it("matches NZ public holidays and Easter dates across 2024–2035", () => {
    for (let year = 2024; year <= 2035; year++) {
      expect(Array.from(newGetNZPublicHolidays(year).entries())).toEqual(
        Array.from(origGetNZPublicHolidays(year).entries())
      );

      const origEaster = origGetEasterDates(year);
      const newEaster = newGetEasterDates(year);
      expect(newEaster.goodFriday.getTime()).toBe(origEaster.goodFriday.getTime());
      expect(newEaster.easterSunday.getTime()).toBe(origEaster.easterSunday.getTime());
      expect(newEaster.easterMonday.getTime()).toBe(origEaster.easterMonday.getTime());
      expect(newEaster.easterTuesday.getTime()).toBe(origEaster.easterTuesday.getTime());
    }
  });

  it("matches all 16 regional anniversaries and address detection", () => {
    expect(NEW_REGIONS.length).toBe(ORIG_REGIONS.length);
    for (let i = 0; i < ORIG_REGIONS.length; i++) {
      const origDate = origCalculateAnniversaryDate(ORIG_REGIONS[i], 2026);
      const newDate = newCalculateAnniversaryDate(NEW_REGIONS[i], 2026);
      expect(newDate.getTime()).toBe(origDate.getTime());

      const sampleAddress = `1 Main Street, ${ORIG_REGIONS[i].keywords[0]}`;
      expect(newGetDetectedRegion(sampleAddress, 2026)).toEqual(
        origGetDetectedRegion(sampleAddress, 2026)
      );
    }
  });

  it("matches addWorkingDays, subtractWorkingDays, and addCalendarUnits", () => {
    const start = new Date(2025, 11, 20);
    expect(
      newAddWorkingDays({
        startDate: start,
        workingDays: 15,
        address: "100 Queen St, Auckland",
        isLIM: true,
      })
    ).toEqual(
      origAddWorkingDays({
        startDate: start,
        workingDays: 15,
        address: "100 Queen St, Auckland",
        isLIM: true,
      })
    );

    expect(
      newSubtractWorkingDays({
        startDate: new Date(2026, 3, 8),
        workingDays: 5,
        address: "10 Tay St, Invercargill",
      })
    ).toEqual(
      origSubtractWorkingDays({
        startDate: new Date(2026, 3, 8),
        workingDays: 5,
        address: "10 Tay St, Invercargill",
      })
    );

    expect(
      newAddCalendarUnits({
        startDate: new Date(2026, 0, 31),
        value: 1,
        unit: "months",
      })
    ).toEqual(
      origAddCalendarUnits({
        startDate: new Date(2026, 0, 31),
        value: 1,
        unit: "months",
      })
    );
  });

  it("matches full calculateDates output for Standard Residential (Property + Xmas + LIM)", () => {
    const origInput = origApplyPreset({
      current: origCreateEmptyCalculator("property"),
      presetId: "standard-residential",
    });
    origInput.agreement.agreementDate = new Date(2025, 11, 18);
    origInput.agreement.propertyAddress = "10 Queen Street, Auckland";
    origInput.preSettlement = { enabled: true, value: 2 };
    origInput.sunset = { enabled: true, value: 6, unit: "months" };

    const newInput = newApplyPreset({
      current: newCreateEmptyCalculator("property"),
      presetId: "standard-residential",
    });
    newInput.agreement.agreementDate = new Date(2025, 11, 18);
    newInput.agreement.propertyAddress = "10 Queen Street, Auckland";
    newInput.preSettlement = { enabled: true, value: 2 };
    newInput.sunset = { enabled: true, value: 6, unit: "months" };

    expect(newCalculateDates(newInput)).toEqual(origCalculateDates(origInput));
  });

  it("matches full calculateDates output for Business Sale with Restraint, Vendor Assistance, and Custom Conditions", () => {
    const origInput = origApplyPreset({
      current: origCreateEmptyCalculator("business"),
      presetId: "standard-business-sale",
    });
    origInput.agreement.agreementDate = new Date(2026, 2, 16);
    origInput.agreement.businessAddress = "50 Lambton Quay, Wellington";
    origInput.agreement.businessName = "Harbour Cafe";
    origInput.restraint = { enabled: true, value: 2, unit: "years" };
    origInput.vendorAssistance = { enabled: true, value: 10 };
    origInput.selectedConditions.push({
      conditionId: "business-stocktake",
      enabled: true,
      value: 2,
      unit: "wd",
      baseDate: "settlement",
    });
    origInput.customConditions = [
      {
        id: "custom-1",
        label: "Franchise Approval",
        clause: "SC 12",
        value: 5,
        unit: "wd",
        baseDate: "unconditional",
        enabled: true,
      },
    ];

    const newInput = newApplyPreset({
      current: newCreateEmptyCalculator("business"),
      presetId: "standard-business-sale",
    });
    newInput.agreement.agreementDate = new Date(2026, 2, 16);
    newInput.agreement.businessAddress = "50 Lambton Quay, Wellington";
    newInput.agreement.businessName = "Harbour Cafe";
    newInput.restraint = { enabled: true, value: 2, unit: "years" };
    newInput.vendorAssistance = { enabled: true, value: 10 };
    newInput.selectedConditions.push({
      conditionId: "business-stocktake",
      enabled: true,
      value: 2,
      unit: "wd",
      baseDate: "settlement",
    });
    newInput.customConditions = [
      {
        id: "custom-1",
        label: "Franchise Approval",
        clause: "SC 12",
        value: 5,
        unit: "wd",
        baseDate: "unconditional",
        enabled: true,
      },
    ];

    expect(newCalculateDates(newInput)).toEqual(origCalculateDates(origInput));
  });

  it("matches validation error outputs identically", () => {
    const origInvalid = origCreateEmptyCalculator("property");
    origInvalid.agreement.propertyAddress = "x";

    const newInvalid = newCreateEmptyCalculator("property");
    newInvalid.agreement.propertyAddress = "x";

    expect(newValidateCalculatorInput(newInvalid)).toEqual(
      origValidateCalculatorInput(origInvalid)
    );
    expect(newCalculateDates(newInvalid)).toEqual(
      origCalculateDates(origInvalid)
    );
  });
});
