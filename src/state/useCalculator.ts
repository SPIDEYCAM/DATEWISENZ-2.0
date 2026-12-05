"use client";

import { useState } from "react";
import type {
  CalculatorInput,
  CalculationMode,
  CustomConditionInput,
} from "@/domain/types/calculator";
import type { ConditionBaseDate, ConditionUnit } from "@/domain/types/condition";
import type { CalculationOutput } from "@/domain/types/result";
import { calculateDates } from "@/domain/calculator/calculate";
import {
  applyPreset,
  clearConditions,
  createEmptyCalculator,
} from "@/domain/calculator/presets";

interface UpdateConditionPayload {
  conditionId: string;
  value?: number;
  unit?: ConditionUnit;
  enabled?: boolean;
  baseDate?: ConditionBaseDate;
}

export function useCalculatorState(initialMode: CalculationMode = "property") {
  const [input, setInput] = useState<CalculatorInput>(
    createEmptyCalculator(initialMode)
  );
  const [output, setOutput] = useState<CalculationOutput | null>(null);
  const [loading, setLoading] = useState(false);

  function calculate() {
    setLoading(true);
    try {
      const result = calculateDates(input);
      setOutput(result);
    } finally {
      setLoading(false);
    }
  }

  function resetCalculator() {
    setInput(createEmptyCalculator(input.mode));
    setOutput(null);
  }

  function setMode(mode: CalculationMode) {
    setInput(createEmptyCalculator(mode));
    setOutput(null);
  }

  function setAgreementDate(date: Date | null) {
    setInput((prev) => ({
      ...prev,
      agreement: {
        ...prev.agreement,
        agreementDate: date,
      },
    }));
  }

  function setAddress(address: string) {
    setInput((prev) => ({
      ...prev,
      agreement: {
        ...prev.agreement,
        propertyAddress:
          prev.mode === "property" ? address : prev.agreement.propertyAddress,
        businessAddress:
          prev.mode === "business" ? address : prev.agreement.businessAddress,
      },
    }));
  }

  function setBusinessName(businessName: string) {
    setInput((prev) => ({
      ...prev,
      agreement: {
        ...prev.agreement,
        businessName,
      },
    }));
  }

  function updateCondition({
    conditionId,
    value,
    unit,
    enabled,
    baseDate,
  }: UpdateConditionPayload) {
    setInput((prev) => {
      const existing = prev.selectedConditions.find(
        (c) => c.conditionId === conditionId
      );

      if (!existing) {
        return {
          ...prev,
          selectedConditions: [
            ...prev.selectedConditions,
            {
              conditionId,
              enabled: enabled ?? true,
              value: value ?? 10,
              unit: unit ?? "wd",
              baseDate: baseDate ?? "agreement",
            },
          ],
        };
      }

      return {
        ...prev,
        selectedConditions: prev.selectedConditions.map((condition) => {
          if (condition.conditionId !== conditionId) {
            return condition;
          }
          return {
            ...condition,
            enabled: enabled ?? condition.enabled,
            value: value ?? condition.value,
            unit: unit ?? condition.unit,
            baseDate: baseDate ?? condition.baseDate,
          };
        }),
      };
    });
  }

  function removeCondition(conditionId: string) {
    setInput((prev) => ({
      ...prev,
      selectedConditions: prev.selectedConditions.filter(
        (condition) => condition.conditionId !== conditionId
      ),
    }));
  }

  function addCustomCondition(condition: CustomConditionInput) {
    setInput((prev) => ({
      ...prev,
      customConditions: [...(prev.customConditions ?? []), condition],
    }));
  }

  function updateCustomCondition(
    id: string,
    updates: Partial<CustomConditionInput>
  ) {
    setInput((prev) => ({
      ...prev,
      customConditions:
        prev.customConditions?.map((condition) =>
          condition.id === id ? { ...condition, ...updates } : condition
        ) ?? [],
    }));
  }

  function removeCustomCondition(id: string) {
    setInput((prev) => ({
      ...prev,
      customConditions:
        prev.customConditions?.filter((condition) => condition.id !== id) ?? [],
    }));
  }

  function applyCalculatorPreset(presetId: string) {
    setInput((prev) => applyPreset({ current: prev, presetId }));
    setOutput(null);
  }

  function clearPresetConditions() {
    setInput((prev) => clearConditions(prev));
    setOutput(null);
  }

  function updateSettlement(
    settlement: Partial<CalculatorInput["settlement"]>
  ) {
    setInput((prev) => ({
      ...prev,
      settlement: { ...prev.settlement!, ...settlement },
    }));
  }

  function updatePreSettlement(
    preSettlement: Partial<CalculatorInput["preSettlement"]>
  ) {
    setInput((prev) => ({
      ...prev,
      preSettlement: { ...prev.preSettlement!, ...preSettlement },
    }));
  }

  function updateSunset(sunset: Partial<CalculatorInput["sunset"]>) {
    setInput((prev) => ({
      ...prev,
      sunset: { ...prev.sunset!, ...sunset },
    }));
  }

  function updateRestraint(restraint: Partial<CalculatorInput["restraint"]>) {
    setInput((prev) => ({
      ...prev,
      restraint: { ...prev.restraint!, ...restraint },
    }));
  }

  function updateVendorAssistance(
    vendorAssistance: Partial<CalculatorInput["vendorAssistance"]>
  ) {
    setInput((prev) => ({
      ...prev,
      vendorAssistance: { ...prev.vendorAssistance!, ...vendorAssistance },
    }));
  }

  return {
    input,
    output,
    loading,
    calculate,
    resetCalculator,
    setMode,
    setAgreementDate,
    setAddress,
    setBusinessName,
    updateCondition,
    removeCondition,
    addCustomCondition,
    updateCustomCondition,
    removeCustomCondition,
    applyCalculatorPreset,
    clearPresetConditions,
    updateSettlement,
    updatePreSettlement,
    updateSunset,
    updateRestraint,
    updateVendorAssistance,
  };
}
