import type { CalculationOutput } from "@/domain/types/result";

/**
 * Verified baseline calculation snapshots captured from original DATEWISENZ
 * during Phase 3 parity verification. Stored in-repo for portable CI/local testing
 * without requiring the original DATEWISENZ directory.
 */
export const BASELINE_STANDARD_RESIDENTIAL_XMAS_AUCKLAND = {
  unconditionalFormatted: "2026-01-23",
  results: [
    {
      id: "finance",
      label: "Finance",
      clause: "Cl 9.1",
      type: "condition",
      formattedDate: "2026-01-16",
      subLabel: "10 wd",
    },
    {
      id: "building",
      label: "Building Report",
      clause: "Cl 9.4",
      type: "condition",
      formattedDate: "2026-01-23",
      subLabel: "15 wd",
    },
    {
      id: "lim",
      label: "LIM Report",
      clause: "Cl 9.3",
      type: "condition",
      formattedDate: "2026-02-02",
      subLabel: "15 wd",
    },
  ],
};

export const BASELINE_EASTER_2026 = {
  goodFriday: "2026-04-03",
  easterSunday: "2026-04-05",
  easterMonday: "2026-04-06",
  easterTuesday: "2026-04-07",
};

export const BASELINE_HOLIDAYS_2027_XMAS_COLLISION = {
  christmasObserved: "2027-12-27",
  boxingDayObserved: "2027-12-28",
};

export function summarizeOutputForBaseline(output: CalculationOutput) {
  return {
    success: output.success,
    unconditionalFormatted: output.unconditionalFormatted,
    results: output.results.map((r) => ({
      id: r.id,
      formattedDate: r.formattedDate,
      type: r.type,
    })),
    exclusionSummary: output.exclusionSummary,
  };
}
