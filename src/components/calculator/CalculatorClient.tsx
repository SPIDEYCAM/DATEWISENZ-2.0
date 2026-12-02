"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import {
  BUSINESS_CONDITIONS,
  PROPERTY_CONDITIONS,
} from "@/domain/constants";
import { fmt, parseLocalDate } from "@/domain/calculator/dateFormatting";
import { CalendarPanel } from "@/components/calendar";
import { useCalculator, useRegionDetection } from "@/state";
import { AgreementSection } from "./AgreementSection";
import { CalculatorActions } from "./CalculatorActions";
import { CalculatorModeToggle } from "./CalculatorModeToggle";
import { CalculatorShell } from "./CalculatorShell";
import { ConditionCard } from "./ConditionCard";
import { ConditionSelector } from "./ConditionSelector";
import { CustomConditionForm } from "./CustomConditionForm";
import { PresetSelector } from "./PresetSelector";
import { ResultsPanel } from "./ResultsPanel";
import { SettlementSection } from "./SettlementSection";
import { SunsetSection } from "./SunsetSection";

const WorkingDaysLog = dynamic(() =>
  import("./WorkingDaysLog").then((mod) => mod.WorkingDaysLog)
);

export function CalculatorClient() {
  const {
    input,
    output,
    loading,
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
    calculate,
    resetCalculator,
  } = useCalculator();

  const [activePresetId, setActivePresetId] = useState<string | undefined>();

  const address =
    input.mode === "property"
      ? input.agreement.propertyAddress || ""
      : input.agreement.businessAddress || "";

  const agreementDate = input.agreement.agreementDate
    ? fmt(input.agreement.agreementDate)
    : "";

  const { detectedRegion, anniversaryDate } = useRegionDetection({
    address,
    year:
      input.agreement.agreementDate?.getFullYear() || new Date().getFullYear(),
  });

  const conditionLibrary =
    input.mode === "property" ? PROPERTY_CONDITIONS : BUSINESS_CONDITIONS;

  const activeConditions = input.selectedConditions.map((selected) => {
    const condition = conditionLibrary.find(
      (c) => c.id === selected.conditionId
    );
    return { selected, condition };
  });

  const resultPanel = useMemo(
    () => (
      <div className="flex flex-col gap-5">
        <CalendarPanel
          agreementDate={input.agreement.agreementDate}
          mode={input.mode}
          output={output}
          onSelectAgreementDate={setAgreementDate}
        />
        <ResultsPanel output={output} loading={loading} />
      </div>
    ),
    [input.agreement.agreementDate, input.mode, output, loading, setAgreementDate]
  );

  function handlePresetSelect(preset: { id: string }) {
    if (activePresetId === preset.id) {
      setActivePresetId(undefined);
      clearPresetConditions();
      return;
    }
    setActivePresetId(preset.id);
    applyCalculatorPreset(preset.id);
  }

  return (
    <CalculatorShell results={resultPanel}>
      <CalculatorModeToggle
        mode={input.mode}
        onChange={(mode) => {
          setActivePresetId(undefined);
          setMode(mode);
        }}
      />

      <AgreementSection
        mode={input.mode}
        agreementDate={agreementDate}
        address={address}
        businessName={input.agreement.businessName || ""}
        detectedRegion={detectedRegion?.name || null}
        anniversaryDate={anniversaryDate}
        onAgreementDateChange={(value) =>
          setAgreementDate(parseLocalDate(value))
        }
        onAddressChange={setAddress}
        onBusinessNameChange={setBusinessName}
      />

      <PresetSelector
        mode={input.mode}
        activePresetId={activePresetId}
        onSelect={handlePresetSelect}
      />

      <ConditionSelector
        mode={input.mode}
        selectedConditionIds={input.selectedConditions.map(
          (condition) => condition.conditionId
        )}
        onSelect={(condition) => {
          updateCondition({
            conditionId: condition.id,
            enabled: true,
            value: condition.defaultDays,
            unit: condition.defaultUnit,
            baseDate: condition.defaultBaseDate ?? "agreement",
          });
        }}
      />

      {(activeConditions.length > 0 ||
        (input.customConditions ?? []).length > 0) && (
        <div className="flex flex-col gap-3">
          {activeConditions.map(({ selected, condition }) => {
            if (!condition) return null;
            return (
              <ConditionCard
                key={condition.id}
                condition={condition}
                enabled={selected.enabled}
                value={selected.value}
                unit={selected.unit}
                baseDate={selected.baseDate}
                onToggle={(enabled) =>
                  updateCondition({ conditionId: condition.id, enabled })
                }
                onValueChange={(value) =>
                  updateCondition({ conditionId: condition.id, value })
                }
                onUnitChange={(unit) =>
                  updateCondition({ conditionId: condition.id, unit })
                }
                onBaseDateChange={(baseDate) =>
                  updateCondition({ conditionId: condition.id, baseDate })
                }
                onRemove={() => removeCondition(condition.id)}
              />
            );
          })}

          {(input.customConditions ?? []).map((condition) => (
            <ConditionCard
              key={condition.id}
              condition={{
                id: condition.id,
                name: condition.label,
                clause: condition.clause || "Custom",
                defaultDays: condition.value,
                defaultUnit: condition.unit,
                type: "custom",
                hint: condition.description,
                mode: input.mode,
              }}
              enabled={condition.enabled}
              value={condition.value}
              unit={condition.unit}
              baseDate={condition.baseDate}
              onToggle={(enabled) =>
                updateCustomCondition(condition.id, { enabled })
              }
              onValueChange={(value) =>
                updateCustomCondition(condition.id, { value })
              }
              onUnitChange={(unit) =>
                updateCustomCondition(condition.id, { unit })
              }
              onBaseDateChange={(baseDate) =>
                updateCustomCondition(condition.id, { baseDate })
              }
              onRemove={() => removeCustomCondition(condition.id)}
            />
          ))}
        </div>
      )}

      <CustomConditionForm addCustomCondition={addCustomCondition} />

      <SettlementSection
        mode={input.mode}
        settlementEnabled={input.settlement?.enabled || false}
        settlementValue={input.settlement?.value || 0}
        settlementType={input.settlement?.type || "wd_unconditional"}
        preSettlementEnabled={input.preSettlement?.enabled || false}
        preSettlementValue={input.preSettlement?.value || 0}
        restraintEnabled={input.restraint?.enabled || false}
        restraintValue={input.restraint?.value || 0}
        restraintUnit={input.restraint?.unit || "months"}
        vendorAssistanceEnabled={input.vendorAssistance?.enabled || false}
        vendorAssistanceValue={input.vendorAssistance?.value || 0}
        onSettlementEnabledChange={(enabled) => updateSettlement({ enabled })}
        onSettlementValueChange={(value) => updateSettlement({ value })}
        onSettlementTypeChange={(type) => updateSettlement({ type })}
        onPreSettlementEnabledChange={(enabled) =>
          updatePreSettlement({ enabled })
        }
        onPreSettlementValueChange={(value) => updatePreSettlement({ value })}
        onRestraintEnabledChange={(enabled) => updateRestraint({ enabled })}
        onRestraintValueChange={(value) => updateRestraint({ value })}
        onRestraintUnitChange={(unit) => updateRestraint({ unit })}
        onVendorAssistanceEnabledChange={(enabled) =>
          updateVendorAssistance({ enabled })
        }
        onVendorAssistanceValueChange={(value) =>
          updateVendorAssistance({ value })
        }
      />

      <SunsetSection
        enabled={input.sunset?.enabled || false}
        value={input.sunset?.value || 0}
        unit={input.sunset?.unit || "months"}
        onEnabledChange={(enabled) => updateSunset({ enabled })}
        onValueChange={(value) => updateSunset({ value })}
        onUnitChange={(unit) => updateSunset({ unit })}
      />

      <CalculatorActions
        loading={loading}
        onCalculate={calculate}
        onReset={() => {
          setActivePresetId(undefined);
          resetCalculator();
        }}
      />

      <section className="rounded-2xl border border-dashed border-border-strong bg-card/60 p-5">
        <div className="flex flex-col gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
            Legal Disclaimer
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            This calculator is intended as a general informational tool for NZ
            property and business agreements. Results may vary depending on
            contractual drafting, special clauses, regional anniversary
            application, public holiday interpretation, LIM exclusions, and
            legislative changes.
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Always verify all dates independently before relying on calculations
            in legal practice or client advice.
          </p>
        </div>
      </section>

      {output?.workings && output.workings.length > 0 && (
        <WorkingDaysLog workings={output.workings} className="mt-2" />
      )}
    </CalculatorShell>
  );
}
