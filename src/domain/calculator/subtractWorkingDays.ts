import {
  stepWorkingDays,
  type WorkingDaysInput,
  type WorkingDaysResult,
} from "./addWorkingDays";

export type SubtractWorkingDaysInput = WorkingDaysInput;
export type SubtractWorkingDaysResult = WorkingDaysResult;

export function subtractWorkingDays(
  input: SubtractWorkingDaysInput
): SubtractWorkingDaysResult {
  return stepWorkingDays(-1, input);
}
