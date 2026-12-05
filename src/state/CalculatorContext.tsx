"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useCalculatorState } from "./useCalculator";

type CalculatorContextValue = ReturnType<typeof useCalculatorState>;

const CalculatorContext = createContext<CalculatorContextValue | null>(null);

export function CalculatorProvider({ children }: { children: ReactNode }) {
  const value = useCalculatorState("property");
  return (
    <CalculatorContext.Provider value={value}>
      {children}
    </CalculatorContext.Provider>
  );
}

export function useCalculator(): CalculatorContextValue {
  const ctx = useContext(CalculatorContext);
  if (!ctx) {
    throw new Error("useCalculator must be used within a CalculatorProvider");
  }
  return ctx;
}
