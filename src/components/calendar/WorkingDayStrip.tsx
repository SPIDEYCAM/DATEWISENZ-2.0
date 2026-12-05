"use client";

import { useMemo, useState, useSyncExternalStore, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { addWorkingDays } from "@/domain/calculator/addWorkingDays";
import { getDetectedRegion } from "@/domain/calculator/anniversary";
import {
  addDays,
  displayDate,
  fmt,
  isWeekend,
  isXmasPeriod,
  normalizeDate,
} from "@/domain/calculator/dateFormatting";
import { getNZPublicHolidays } from "@/domain/calculator/holidays";
import { cn } from "@/lib/utils";
import { useCalculator } from "@/state";
import "./workingDayStrip.css";

const MAX_SLIDER_DAYS = 40;
const emptySubscribe = () => () => { };

function getClientToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

const SHORT_MONTH = new Intl.DateTimeFormat("en-NZ", { month: "short" });

interface StripMilestone {
  id: string;
  label: string;
  workingDays: number;
  startDate: Date;
  isLIM: boolean;
  clause?: string;
}

export function WorkingDayStrip() {
  const { input, output } = useCalculator();

  const clientTodayKey = useSyncExternalStore(
    emptySubscribe,
    () => fmt(getClientToday()),
    () => ""
  );

  const address =
    input.mode === "property"
      ? input.agreement.propertyAddress || ""
      : input.agreement.businessAddress || "";

  const baseStartDate = useMemo(() => {
    if (input.agreement.agreementDate) {
      return normalizeDate(input.agreement.agreementDate);
    }
    if (clientTodayKey) {
      const [y, m, d] = clientTodayKey.split("-").map(Number);
      return new Date(y, m - 1, d);
    }
    return new Date(2026, 0, 1);
  }, [input.agreement.agreementDate, clientTodayKey]);

  const milestones: StripMilestone[] = useMemo(() => {
    if (!output?.results?.length) return [];

    const items: StripMilestone[] = [];
    for (const res of output.results) {
      const matchingWorking = output.workings.find(
        (w) => w.title === res.label
      );
      if (matchingWorking && matchingWorking.unit === "wd") {
        const [y, m, d] = matchingWorking.from.split("-").map(Number);
        const startDate =
          y && m && d ? new Date(y, m - 1, d) : baseStartDate;
        items.push({
          id: res.id,
          label: res.label,
          workingDays: Math.max(1, Math.min(MAX_SLIDER_DAYS, matchingWorking.days)),
          startDate,
          isLIM: res.id === "lim",
          clause: res.clause,
        });
      }
    }
    return items;
  }, [output, baseStartDate]);

  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string | null>(
    null
  );
  const [customDays, setCustomDays] = useState<number>(10);

  const activeMilestone = useMemo(
    () => milestones.find((m) => m.id === selectedMilestoneId) ?? null,
    [milestones, selectedMilestoneId]
  );

  const activeStartDate = activeMilestone?.startDate ?? baseStartDate;
  const activeWorkingDays = activeMilestone?.workingDays ?? customDays;
  const activeIsLIM = activeMilestone?.isLIM ?? false;

  const settlementResult = useMemo(
    () => output?.results?.find((r) => r.type === "settlement") ?? null,
    [output]
  );

  const settlementDateKey = settlementResult
    ? fmt(settlementResult.date)
    : null;

  const detectedRegion = useMemo(
    () => getDetectedRegion(address, activeStartDate.getFullYear()),
    [address, activeStartDate]
  );

  const calculation = useMemo(
    () =>
      addWorkingDays({
        startDate: activeStartDate,
        workingDays: activeWorkingDays,
        address,
        isLIM: activeIsLIM,
      }),
    [activeStartDate, activeWorkingDays, address, activeIsLIM]
  );

  const maxCalculation = useMemo(
    () =>
      addWorkingDays({
        startDate: activeStartDate,
        workingDays: Math.max(MAX_SLIDER_DAYS, activeWorkingDays),
        address,
        isLIM: activeIsLIM,
      }),
    [activeStartDate, activeWorkingDays, address, activeIsLIM]
  );

  const cells = useMemo(() => {
    const startMs = normalizeDate(activeStartDate).getTime();
    const maxEndMs = normalizeDate(maxCalculation.resultDate).getTime();
    const totalCalendarDays = Math.max(
      1,
      Math.round((maxEndMs - startMs) / 86_400_000)
    );

    const endMs = normalizeDate(calculation.resultDate).getTime();
    const holidayCache = new Map<number, Map<string, string>>();

    function getHolidayName(date: Date): string | null {
      const year = date.getFullYear();
      let map = holidayCache.get(year);
      if (!map) {
        map = getNZPublicHolidays(year);
        holidayCache.set(year, map);
      }
      const key = fmt(date);
      if (map.has(key)) return map.get(key) ?? null;

      const region = getDetectedRegion(address, year);
      if (region && fmt(region.anniversaryDate) === key) {
        return `${region.name} Anniversary`;
      }
      if (isXmasPeriod(date, activeIsLIM)) {
        return activeIsLIM ? "LIM Xmas Exclusion" : "Xmas Exclusion";
      }
      return null;
    }

    return Array.from({ length: totalCalendarDays + 1 }, (_, index) => {
      const date = addDays(activeStartDate, index);
      const dateMs = normalizeDate(date).getTime();
      const key = fmt(date);
      const dayNumber = date.getDate();
      const weekend = isWeekend(date);
      const holidayName = index > 0 ? getHolidayName(date) : null;
      const isOff = index > 0 && weekend && !holidayName;
      const isHoliday = index > 0 && Boolean(holidayName);
      const isIn = dateMs <= endMs;
      const isEnd = dateMs === endMs;
      const isSettlement = Boolean(settlementDateKey && key === settlementDateKey);

      return {
        key,
        dayNumber,
        monthLabel: index === 0 || dayNumber === 1 ? SHORT_MONTH.format(date) : null,
        isIn,
        isOff,
        isHoliday,
        isEnd,
        isSettlement,
        title: `${displayDate(date)}${holidayName ? ` — ${holidayName}` : ""}${isSettlement ? " — Settlement Date" : ""}`,
      };
    });
  }, [activeStartDate, maxCalculation.resultDate, calculation.resultDate, address, activeIsLIM, settlementDateKey]);

  const skippedSummary = useMemo(() => {
    let weekends = 0;
    const specialNames: string[] = [];

    for (const item of calculation.skippedDays) {
      if (item.reason === "Weekend") {
        weekends++;
      } else {
        const label = item.description || item.reason;
        if (!specialNames.includes(label)) {
          specialNames.push(label);
        }
      }
    }

    return `Skipped ${weekends} weekend day${weekends === 1 ? "" : "s"}${specialNames.length > 0 ? `, plus ${specialNames.join(", ")}` : ""
      }.`;
  }, [calculation.skippedDays]);

  const fillPercent =
    ((Math.min(MAX_SLIDER_DAYS, activeWorkingDays) - 1) /
      (MAX_SLIDER_DAYS - 1)) *
    100;

  const startLabel = input.agreement.agreementDate
    ? displayDate(activeStartDate)
    : "today";

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Calculator</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {settlementResult && (
            <span className="rounded-lg bg-violet-600 px-3 py-1 text-xs font-medium text-white dark:bg-violet-400 dark:text-[#141715]">
              Settlement: {settlementResult.displayDate}
            </span>
          )}
          {detectedRegion && (
            <span className="rounded-lg bg-surface px-3 py-1 text-xs font-medium text-foreground">
              Region: {detectedRegion.name}
            </span>
          )}
        </div>
      </div>

      {milestones.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="font-oswald text-xs tracking-[0.18em] uppercase text-muted-foreground">
            Calculated Milestones
          </span>
          <div className="flex flex-wrap gap-2">
            {milestones.map((item) => {
              const isActive = selectedMilestoneId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedMilestoneId(item.id);
                    setCustomDays(item.workingDays);
                  }}
                  className={cn(
                    "cursor-pointer rounded-xl px-3.5 py-2 text-xs font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-surface text-foreground hover:bg-card-elevated"
                  )}
                >
                  {item.label} ({item.workingDays} wd)
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="days">
        <p className="days__line text-foreground">
          <output>{activeWorkingDays}</output> working days from{" "}
          <span>{startLabel}</span> in New Zealand is{" "}
          <output className="days__out">
            {displayDate(calculation.resultDate)}
          </output>
        </p>

        <input
          className="days__range"
          type="range"
          min={1}
          max={MAX_SLIDER_DAYS}
          value={Math.min(MAX_SLIDER_DAYS, activeWorkingDays)}
          aria-label="Working days"
          style={{ "--fill": `${fillPercent}%` } as CSSProperties}
          onChange={(e) => {
            setSelectedMilestoneId(null);
            setCustomDays(Number(e.target.value));
          }}
        />

        <div className="pb-2 sm:pt-5">
          <ol className="days__strip">
            {cells.map((cell) => (
              <li
                key={cell.key}
                title={cell.title}
                className={cn(
                  cell.isHoliday && "is-holiday",
                  cell.isOff && "is-off",
                  cell.isIn && "is-in",
                  cell.isEnd && "is-end",
                  cell.isSettlement && "is-settlement"
                )}
              >
                <b>{cell.dayNumber}</b>
                {cell.monthLabel && <i>{cell.monthLabel}</i>}
              </li>
            ))}
          </ol>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          {skippedSummary}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-5 border-t border-border pt-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block size-3 bg-foreground"
          />
          <span>Working day</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 border-b border-muted-foreground"
          />
          <span>Weekend</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block size-3"
            style={{
              background:
                "repeating-linear-gradient(135deg, var(--primary) 0 2px, transparent 2px 5px)",
            }}
          />
          <span>Holiday / Exclusion</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block size-3 bg-primary"
          />
          <span>Target Date</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block size-3 bg-violet-600 dark:bg-violet-400"
          />
          <span>Settlement Date</span>
        </div>
      </div>
    </div>
  );
}
