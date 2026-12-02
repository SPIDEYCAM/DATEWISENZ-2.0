import type {
  CalculatorInput,
  ValidationError,
} from "@/domain/types/calculator";

function isValidDate(value: unknown): value is Date {
  return value instanceof Date && !isNaN(value.getTime());
}

export function validateAgreementDate(date: Date | null): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!date) {
    errors.push({
      field: "agreementDate",
      message: "Agreement date is required.",
    });
    return errors;
  }

  if (!isValidDate(date)) {
    errors.push({
      field: "agreementDate",
      message: "Invalid agreement date.",
    });
  }

  return errors;
}

export function validateConditionValue(
  value: number,
  field: string
): ValidationError[] {
  const errors: ValidationError[] = [];

  if (typeof value !== "number" || Number.isNaN(value)) {
    errors.push({
      field,
      message: "Condition value must be a valid number.",
    });
    return errors;
  }

  if (value < 0) {
    errors.push({
      field,
      message: "Condition value cannot be negative.",
    });
  }

  if (value > 999) {
    errors.push({
      field,
      message: "Condition value is unrealistically large.",
    });
  }

  return errors;
}

export function validateAddress(address?: string): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!address) {
    return errors;
  }

  if (address.trim().length < 3) {
    errors.push({
      field: "address",
      message: "Address appears too short.",
    });
  }

  if (address.length > 500) {
    errors.push({
      field: "address",
      message: "Address exceeds maximum length.",
    });
  }

  return errors;
}

export function validateSettlement(settlement?: {
  enabled: boolean;
  value: number;
}): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!settlement?.enabled) {
    return errors;
  }

  if (settlement.value <= 0) {
    errors.push({
      field: "settlement",
      message: "Settlement value must be greater than zero.",
    });
  }

  return errors;
}

export function validateCustomConditions(
  customConditions?: { label: string; value: number }[]
): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!customConditions?.length) {
    return errors;
  }

  customConditions.forEach((condition, index) => {
    if (!condition.label?.trim()) {
      errors.push({
        field: `customCondition.${index}.label`,
        message: "Custom condition label is required.",
      });
    }

    errors.push(
      ...validateConditionValue(
        condition.value,
        `customCondition.${index}.value`
      )
    );
  });

  return errors;
}

export function validateCalculatorInput(
  input: CalculatorInput
): ValidationError[] {
  const errors: ValidationError[] = [];

  errors.push(...validateAgreementDate(input.agreement.agreementDate));
  errors.push(
    ...validateAddress(
      input.agreement.propertyAddress || input.agreement.businessAddress
    )
  );

  input.selectedConditions.forEach((condition, index) => {
    if (!condition.enabled) {
      return;
    }
    errors.push(
      ...validateConditionValue(
        condition.value,
        `selectedCondition.${index}`
      )
    );
  });

  errors.push(...validateCustomConditions(input.customConditions));
  errors.push(...validateSettlement(input.settlement));

  if (input.preSettlement?.enabled && input.preSettlement.value < 0) {
    errors.push({
      field: "preSettlement",
      message: "Pre-settlement value cannot be negative.",
    });
  }

  if (input.sunset?.enabled && input.sunset.value <= 0) {
    errors.push({
      field: "sunset",
      message: "Sunset value must be greater than zero.",
    });
  }

  if (input.restraint?.enabled && input.restraint.value <= 0) {
    errors.push({
      field: "restraint",
      message: "Restraint value must be greater than zero.",
    });
  }

  return errors;
}

export function isCalculatorInputValid(input: CalculatorInput): boolean {
  return validateCalculatorInput(input).length === 0;
}
