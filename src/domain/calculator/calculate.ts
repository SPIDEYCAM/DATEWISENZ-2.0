import type { CalculatorInput } from "@/domain/types/calculator";
import type {
  CalcResult,
  CalculationOutput,
  WorkingLog,
} from "@/domain/types/result";
import type { SkippedDay } from "@/domain/types/holiday";
import type { Condition, ConditionUnit } from "@/domain/types/condition";
import {
  BUSINESS_CONDITIONS,
  PROPERTY_CONDITIONS,
} from "@/domain/constants";
import { validateCalculatorInput } from "@/domain/validation/validation";
import { displayDate, fmt, getDayName } from "./dateFormatting";
import { addWorkingDays } from "./addWorkingDays";
import { subtractWorkingDays } from "./subtractWorkingDays";
import { addCalendarUnits } from "./addCalendarUnits";

function buildResult(
  id: string,
  label: string,
  clause: string | undefined,
  date: Date,
  type: CalcResult["type"],
  subLabel?: string,
  custom?: boolean
): CalcResult {
  return {
    id,
    label,
    clause,
    type,
    date,
    formattedDate: fmt(date),
    displayDate: displayDate(date),
    dayName: getDayName(date),
    subLabel,
    custom,
  };
}

interface ConditionCalculationResult {
  resultDate: Date;
  skippedDays: SkippedDay[];
}

function calculateCondition({
  startDate,
  value,
  unit,
  address,
  isLIM,
}: {
  startDate: Date;
  value: number;
  unit: ConditionUnit;
  address?: string;
  isLIM?: boolean;
}): ConditionCalculationResult {
  if (unit === "wd") {
    const result = addWorkingDays({
      startDate,
      workingDays: value,
      address,
      isLIM,
    });
    return {
      resultDate: result.resultDate,
      skippedDays: result.skippedDays,
    };
  }

  const result = addCalendarUnits({
    startDate,
    value,
    unit: unit === "cd" ? "days" : unit,
  });

  return {
    resultDate: result.resultDate,
    skippedDays: [],
  };
}

function appendConditionGroup({
  input,
  allConditions,
  baseDateFilter,
  startDate,
  fromLabel,
  address,
  results,
  workings,
  exclusions,
}: {
  input: CalculatorInput;
  allConditions: Condition[];
  baseDateFilter: "agreement" | "unconditional" | "settlement";
  startDate: Date;
  fromLabel: string;
  address?: string;
  results: CalcResult[];
  workings: WorkingLog[];
  exclusions: SkippedDay[];
}) {
  const standardGroup = input.selectedConditions.filter((c) => {
    if (!c.enabled) return false;
    if (baseDateFilter === "agreement") {
      return !c.baseDate || c.baseDate === "agreement";
    }
    return c.baseDate === baseDateFilter;
  });

  standardGroup.forEach((selected) => {
    const condition = allConditions.find((c) => c.id === selected.conditionId);
    if (!condition) return;

    const { resultDate, skippedDays } = calculateCondition({
      startDate,
      value: selected.value,
      unit: selected.unit,
      address,
      isLIM: condition.isLIM,
    });

    results.push(
      buildResult(
        condition.id,
        condition.name,
        condition.clause,
        resultDate,
        "condition",
        `${selected.value} ${selected.unit}`
      )
    );

    workings.push({
      title: condition.name,
      from: fmt(startDate),
      fromLabel,
      days: selected.value,
      unit: selected.unit,
      result: fmt(resultDate),
      skipped: skippedDays,
    });

    exclusions.push(...skippedDays);
  });

  const customGroup = (input.customConditions ?? []).filter(
    (c) => c.enabled && c.baseDate === baseDateFilter
  );

  customGroup.forEach((selected) => {
    const { resultDate, skippedDays } = calculateCondition({
      startDate,
      value: selected.value,
      unit: selected.unit,
      address,
    });

    results.push(
      buildResult(
        selected.id,
        selected.label,
        selected.clause,
        resultDate,
        "condition",
        `${selected.value} ${selected.unit}`,
        true
      )
    );

    workings.push({
      title: selected.label,
      from: fmt(startDate),
      fromLabel,
      days: selected.value,
      unit: selected.unit,
      result: fmt(resultDate),
      skipped: skippedDays,
    });

    exclusions.push(...skippedDays);
  });
}

export function calculateDates(input: CalculatorInput): CalculationOutput {
  const validationErrors = validateCalculatorInput(input);

  if (validationErrors.length > 0) {
    return {
      success: false,
      results: [],
      workings: [],
      exclusions: [],
      errors: validationErrors.map((e) => e.message),
    };
  }

  const agreementDate = input.agreement.agreementDate!;
  const address =
    input.agreement.propertyAddress || input.agreement.businessAddress;

  const results: CalcResult[] = [];
  const workings: WorkingLog[] = [];
  const exclusions: SkippedDay[] = [];

  const allConditions =
    input.mode === "property" ? PROPERTY_CONDITIONS : BUSINESS_CONDITIONS;

  appendConditionGroup({
    input,
    allConditions,
    baseDateFilter: "agreement",
    startDate: agreementDate,
    fromLabel: "Agreement Date",
    address,
    results,
    workings,
    exclusions,
  });

  let intermediateUnconditionalDate: Date | null = null;
  if (results.length > 0) {
    const sorted = [...results].sort(
      (a, b) => a.date.getTime() - b.date.getTime()
    );
    intermediateUnconditionalDate = sorted[sorted.length - 1].date;
  }

  if (intermediateUnconditionalDate) {
    appendConditionGroup({
      input,
      allConditions,
      baseDateFilter: "unconditional",
      startDate: intermediateUnconditionalDate,
      fromLabel: "Unconditional Date",
      address,
      results,
      workings,
      exclusions,
    });
  }

  const unconditionalDate = intermediateUnconditionalDate;
  if (unconditionalDate) {
    results.push(
      buildResult(
        "unconditional",
        "Unconditional Date",
        undefined,
        unconditionalDate,
        "unconditional"
      )
    );
  }

  let settlementDate: Date | null = null;

  if (input.settlement?.enabled) {
    const baseDate = input.settlement.type.includes("unconditional")
      ? unconditionalDate
      : agreementDate;

    if (baseDate) {
      let localSettlementDate: Date;
      const isWorking = input.settlement.type.startsWith("wd");

      if (isWorking) {
        const result = addWorkingDays({
          startDate: baseDate,
          workingDays: input.settlement.value,
          address,
        });

        localSettlementDate = result.resultDate;
        exclusions.push(...result.skippedDays);
        workings.push({
          title: "Settlement",
          from: fmt(baseDate),
          fromLabel: input.settlement.type.includes("unconditional")
            ? "Unconditional Date"
            : "Agreement Date",
          days: input.settlement.value,
          unit: "wd",
          result: fmt(localSettlementDate),
          skipped: result.skippedDays,
        });
      } else {
        localSettlementDate = addCalendarUnits({
          startDate: baseDate,
          value: input.settlement.value,
          unit: "months",
        }).resultDate;
      }

      settlementDate = localSettlementDate;

      results.push(
        buildResult(
          "settlement",
          "Settlement Date",
          undefined,
          settlementDate,
          "settlement"
        )
      );

      if (input.preSettlement?.enabled) {
        const inspection = subtractWorkingDays({
          startDate: localSettlementDate,
          workingDays: input.preSettlement.value,
          address,
        });

        results.push(
          buildResult(
            "pre-settlement",
            "Pre-Settlement Inspection",
            undefined,
            inspection.resultDate,
            "presettlement"
          )
        );
        exclusions.push(...inspection.skippedDays);
        workings.push({
          title: "Pre-Settlement Inspection",
          from: fmt(localSettlementDate),
          fromLabel: "Settlement Date",
          days: input.preSettlement.value,
          unit: "wd",
          result: fmt(inspection.resultDate),
          skipped: inspection.skippedDays,
        });
      }

      if (input.restraint?.enabled) {
        const restraintDate = addCalendarUnits({
          startDate: localSettlementDate,
          value: input.restraint.value,
          unit: input.restraint.unit,
        }).resultDate;

        results.push(
          buildResult(
            "restraint",
            "Restraint Expiry",
            undefined,
            restraintDate,
            "restraint"
          )
        );
      }

      if (input.vendorAssistance?.enabled) {
        const vendorAssist = addWorkingDays({
          startDate: localSettlementDate,
          workingDays: input.vendorAssistance.value,
          address,
        });

        results.push(
          buildResult(
            "vendor-assistance",
            "Vendor Assistance Expiry",
            undefined,
            vendorAssist.resultDate,
            "vendor-assistance"
          )
        );
        exclusions.push(...vendorAssist.skippedDays);
      }
    }
  }

  if (settlementDate) {
    appendConditionGroup({
      input,
      allConditions,
      baseDateFilter: "settlement",
      startDate: settlementDate,
      fromLabel: "Settlement Date",
      address,
      results,
      workings,
      exclusions,
    });
  }

  if (input.sunset?.enabled) {
    const sunsetDate = addCalendarUnits({
      startDate: agreementDate,
      value: input.sunset.value,
      unit: input.sunset.unit,
    }).resultDate;

    results.push(
      buildResult(
        "sunset",
        "Sunset / Longstop Date",
        undefined,
        sunsetDate,
        "sunset"
      )
    );
  }

  results.sort((a, b) => a.date.getTime() - b.date.getTime());

  const exclusionSummary = {
    total: exclusions.length,
    weekends: exclusions.filter((e) => e.reason === "Weekend").length,
    publicHolidays: exclusions.filter(
      (e) => e.reason === "Public Holiday" || e.reason === "Observed Holiday"
    ).length,
    christmasDays: exclusions.filter((e) => e.reason === "Christmas Exclusion")
      .length,
    regionalAnniversaries: exclusions.filter(
      (e) => e.reason === "Regional Anniversary"
    ).length,
    limExclusions: exclusions.filter((e) => e.reason === "LIM Exclusion")
      .length,
  };

  return {
    success: true,
    results,
    workings,
    exclusions,
    exclusionSummary,
    unconditionalDate,
    unconditionalFormatted: unconditionalDate ? fmt(unconditionalDate) : null,
  };
}
