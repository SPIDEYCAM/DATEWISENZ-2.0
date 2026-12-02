import {
  BUSINESS_PRESETS,
  PROPERTY_PRESETS,
} from "@/domain/constants/presets";
import type {
  CalculatorInput,
  CalculationMode,
} from "@/domain/types/calculator";
import type {
  ConditionBaseDate,
  SelectedCondition,
} from "@/domain/types/condition";

export interface ApplyPresetOptions {
  current: CalculatorInput;
  presetId: string;
}

function createSelectedCondition(
  conditionId: string,
  value: number,
  unit: "wd" | "cd" | "weeks" | "months" | "years",
  baseDate: ConditionBaseDate = "agreement"
): SelectedCondition {
  return {
    conditionId,
    enabled: true,
    value,
    unit,
    baseDate,
  };
}

export function getPresetsByMode(mode: CalculationMode) {
  return mode === "property" ? PROPERTY_PRESETS : BUSINESS_PRESETS;
}

export function getPresetById(presetId: string) {
  return [...PROPERTY_PRESETS, ...BUSINESS_PRESETS].find(
    (preset) => preset.id === presetId
  );
}

export function applyPreset({
  current,
  presetId,
}: ApplyPresetOptions): CalculatorInput {
  const preset = getPresetById(presetId);

  if (!preset) {
    return current;
  }

  const selectedConditions: SelectedCondition[] = preset.conditions.map(
    (condition) =>
      createSelectedCondition(
        condition.conditionId,
        condition.value || 10,
        condition.unit || "wd"
      )
  );

  return {
    ...current,
    mode: preset.mode,
    selectedConditions,
    settlement: preset.settlement || {
      enabled: false,
      value: 10,
      type: "wd_unconditional",
    },
  };
}

export function clearConditions(current: CalculatorInput): CalculatorInput {
  return {
    ...current,
    selectedConditions: [],
    customConditions: [],
  };
}

export function createEmptyCalculator(
  mode: CalculationMode = "property"
): CalculatorInput {
  return {
    mode,
    agreement: {
      agreementDate: null,
      propertyAddress: "",
      businessAddress: "",
      businessName: "",
    },
    selectedConditions: [],
    customConditions: [],
    settlement: {
      enabled: true,
      value: 10,
      type: "wd_unconditional",
    },
    preSettlement: {
      enabled: false,
      value: 2,
    },
    sunset: {
      enabled: false,
      value: 6,
      unit: "months",
    },
    restraint: {
      enabled: false,
      value: 2,
      unit: "years",
    },
    vendorAssistance: {
      enabled: false,
      value: 10,
    },
  };
}
