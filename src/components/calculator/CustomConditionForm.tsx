"use client";

import { useState } from "react";
import { FileText, Plus } from "lucide-react";
import type { CustomConditionInput } from "@/domain/types/calculator";
import type {
  ConditionBaseDate,
  ConditionUnit,
} from "@/domain/types/condition";
import {
  Button,
  Input,
  SectionHeader,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui";
import { cn } from "@/lib/utils";

interface CustomConditionFormProps {
  addCustomCondition: (condition: CustomConditionInput) => void;
  className?: string;
}

const UNIT_OPTIONS: { label: string; value: ConditionUnit }[] = [
  { label: "Working Days", value: "wd" },
  { label: "Calendar Days", value: "cd" },
  { label: "Weeks", value: "weeks" },
  { label: "Months", value: "months" },
  { label: "Years", value: "years" },
];

export function CustomConditionForm({
  addCustomCondition,
  className,
}: CustomConditionFormProps) {
  const [label, setLabel] = useState("");
  const [description, setDescription] = useState("");
  const [clause, setClause] = useState("");
  const [value, setValue] = useState(10);
  const [unit, setUnit] = useState<ConditionUnit>("wd");
  const [baseDate, setBaseDate] = useState<ConditionBaseDate>("agreement");

  function handleCreate() {
    if (!label.trim()) return;

    addCustomCondition({
      id: crypto.randomUUID(),
      label: label.trim(),
      description: description.trim(),
      clause: clause.trim(),
      value,
      unit,
      baseDate,
      enabled: true,
    });

    setLabel("");
    setDescription("");
    setClause("");
    setValue(10);
    setUnit("wd");
    setBaseDate("agreement");
  }

  return (
    <section
      className={cn(
        "flex flex-col gap-5 rounded-2xl border border-dashed border-border-strong bg-background/40 p-5",
        className
      )}
    >
      <SectionHeader
        icon={<FileText className="size-5" />}
        title="Custom Condition"
        description="Create a custom agreement condition with your own clause reference and calculation settings."
      />

      <div className="grid gap-3 md:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="custom-condition-name"
            className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            Condition Name
          </label>
          <Input
            id="custom-condition-name"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Example: Engineer Approval"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="custom-condition-desc"
            className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            Description
          </label>
          <Input
            id="custom-condition-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="custom-condition-clause"
            className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            Clause Reference
          </label>
          <Input
            id="custom-condition-clause"
            value={clause}
            onChange={(e) => setClause(e.target.value)}
            placeholder="Example: SC 4.1"
          />
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="custom-condition-value"
            className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            Value
          </label>
          <Input
            id="custom-condition-value"
            type="number"
            min={0}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="font-mono"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Calculation Unit
          </span>
          <Select
            value={unit}
            onValueChange={(v) => setUnit(v as ConditionUnit)}
          >
            <SelectTrigger aria-label="Custom condition unit">
              <SelectValue placeholder="Select unit" />
            </SelectTrigger>
            <SelectContent>
              {UNIT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Calculate From
          </span>
          <Select
            value={baseDate}
            onValueChange={(v) => setBaseDate(v as ConditionBaseDate)}
          >
            <SelectTrigger aria-label="Custom condition base date">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="agreement">Agreement Date</SelectItem>
              <SelectItem value="unconditional">Unconditional Date</SelectItem>
              <SelectItem value="settlement">Settlement Date</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleCreate} disabled={!label.trim()}>
          <Plus className="size-4" />
          Add Custom Condition
        </Button>
      </div>
    </section>
  );
}
