"use client";

import { useEffect, useMemo, useState } from "react";
import type { DetectedRegion } from "@/domain/types/region";
import { getDetectedRegion } from "@/domain/calculator/anniversary";

export interface UseRegionDetectionOptions {
  address: string;
  year?: number;
  debounceMs?: number;
}

export function useRegionDetection({
  address,
  year = new Date().getFullYear(),
  debounceMs = 300,
}: UseRegionDetectionOptions) {
  const [detectedRegion, setDetectedRegion] = useState<DetectedRegion | null>(
    null
  );

  const normalizedAddress = useMemo(() => address.trim(), [address]);

  useEffect(() => {
    if (!normalizedAddress) {
      return;
    }

    const timeout = setTimeout(() => {
      setDetectedRegion(getDetectedRegion(normalizedAddress, year));
    }, debounceMs);

    return () => clearTimeout(timeout);
  }, [normalizedAddress, year, debounceMs]);

  const effectiveRegion = normalizedAddress ? detectedRegion : null;

  return {
    loading: false,
    detectedRegion: effectiveRegion,
    hasRegion: !!effectiveRegion,
    regionName: effectiveRegion?.name || null,
    anniversaryDate: effectiveRegion?.formattedDate || null,
  };
}
