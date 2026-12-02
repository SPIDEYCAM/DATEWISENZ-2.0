export type ConditionUnit =
  | "wd" // working days
  | "cd" // calendar days
  | "weeks"
  | "months"
  | "years";

export type ConditionType = "standard" | "special" | "custom";

export type ConditionMode = "property" | "business" | "both";

/**
 * What date should this condition calculate from?
 */
export type ConditionBaseDate = "agreement" | "unconditional" | "settlement";

export interface NoticeChain {
  title: string;
  description: string;
  steps?: string[];
}

export interface Condition {
  id: string;
  name: string;
  clause: string;
  defaultDays: number;
  defaultUnit: ConditionUnit;
  defaultBaseDate?: ConditionBaseDate;
  isLIM?: boolean;
  mode: ConditionMode;
  type?: ConditionType;
  hint?: string;
  custom?: boolean;
  noticeChain?: NoticeChain;
  badge?: string;
  defaultEnabled?: boolean;
}

export interface SelectedCondition {
  conditionId: string;
  enabled: boolean;
  value: number;
  unit: ConditionUnit;
  baseDate: ConditionBaseDate;
  customLabel?: string;
  customClause?: string;
  customDescription?: string;
}
