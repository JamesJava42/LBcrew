import type { PlannerState, EstimateResult } from "./types";
import {
  TOTAL_TURNOVER_BASELINE,
  CLEANING_ONLY_BASELINE,
  JUNK_ONLY_BASELINE,
  ADDON_IMPACTS,
  LOGISTICS_IMPACTS,
} from "./pricingConfig";

export function isCustomQuoteTriggered(state: PlannerState): { triggered: boolean; reasons: string[] } {
  const reasons: string[] = [];
  const { property, serviceCore, junkVolume, logistics } = state;

  if (junkVolume === "full_cleanout") {
    reasons.push("Full unit cleanout requires custom multi-vendor layout planning.");
  }

  if (property.unitSize === "4_plus") {
    reasons.push("4+ bedroom / entire house properties require a custom coordinated quote.");
  }

  if (serviceCore === "total_turnover" && property.unitSize === "3_bedroom") {
    reasons.push("3-bedroom coordinated turnover requires custom vendor scheduling.");
  }

  if (logistics.floorLevel === "4th_plus" && logistics.accessMethod === "stairs_only") {
    reasons.push("4th floor or higher with stairs-only access requires custom labor assessment.");
  }

  if (
    property.utilitiesOn === false &&
    (serviceCore === "cleaning_only" || serviceCore === "total_turnover")
  ) {
    reasons.push("Utilities are off — cleaning scope requires alternate scheduling or generator coordination.");
  }

  return { triggered: reasons.length > 0, reasons };
}

function serviceIncludesCleaning(serviceCore: string | null): boolean {
  return serviceCore === "cleaning_only" || serviceCore === "total_turnover";
}

function serviceIncludesJunk(serviceCore: string | null): boolean {
  return serviceCore === "junk_only" || serviceCore === "total_turnover";
}

export function estimatePlanner(state: PlannerState): EstimateResult {
  const { property, serviceCore, cleaningAddons, junkVolume, logistics } = state;
  const warnings: string[] = [];

  // Utility warning
  if (serviceIncludesCleaning(serviceCore) && property.utilitiesOn === false) {
    warnings.push(
      "Cleaning partners require operational power and running water. If utilities are off, generator coordination, alternative scheduling, or revised scope may apply."
    );
  }

  // Invalid scope: cleaning-only on a non-empty unit
  if (serviceCore === "cleaning_only" && property.unitEmpty === false) {
    return {
      resultType: "INVALID_SCOPE",
      lowCents: 0,
      highCents: 0,
      customReasons: [
        "This unit may not qualify for cleaning-only service because it is not fully cleared. Consider the Total Turnover Package or Junk & Debris Haul-Away first.",
      ],
      warnings,
    };
  }

  // Custom quote check
  const { triggered, reasons } = isCustomQuoteTriggered(state);
  if (triggered) {
    return {
      resultType: "CUSTOM_QUOTE_REQUIRED",
      lowCents: 0,
      highCents: 0,
      customReasons: reasons,
      warnings,
    };
  }

  let low = 0;
  let high = 0;

  // Baseline range
  if (serviceCore === "total_turnover" && property.unitSize) {
    const baseline = TOTAL_TURNOVER_BASELINE[property.unitSize];
    if (baseline && baseline !== "custom") {
      low += baseline.low;
      high += baseline.high;
    }
  } else if (serviceCore === "cleaning_only" && property.unitSize) {
    const baseline = CLEANING_ONLY_BASELINE[property.unitSize];
    if (baseline && baseline !== "custom") {
      low += baseline.low;
      high += baseline.high;
    }
  } else if (serviceCore === "junk_only" && junkVolume) {
    const baseline = JUNK_ONLY_BASELINE[junkVolume];
    if (baseline && baseline !== "custom") {
      low += baseline.low;
      high += baseline.high;
    }
  }

  // Cleaning add-ons (only when service includes cleaning)
  if (serviceIncludesCleaning(serviceCore)) {
    for (const addon of cleaningAddons) {
      const impact = ADDON_IMPACTS[addon];
      if (impact) {
        low += impact.low;
        high += impact.high;
      }
    }

    // Heavy soil combined with large jobs widens range significantly
    if (
      cleaningAddons.includes("heavy_soil") &&
      (property.unitSize === "3_bedroom" || junkVolume === "full_cleanout")
    ) {
      warnings.push(
        "Heavy soil combined with this scope may require additional assessment. A custom quote is strongly recommended."
      );
    }
  }

  // Junk volume add-on (for total_turnover which includes both)
  if (serviceCore === "total_turnover" && junkVolume && junkVolume !== "none") {
    const junkBaseline = JUNK_ONLY_BASELINE[junkVolume];
    if (junkBaseline && junkBaseline !== "custom") {
      low += junkBaseline.low;
      high += junkBaseline.high;
    }
  }

  // Logistics modifiers
  if (logistics.floorLevel) {
    const floorImpact = LOGISTICS_IMPACTS.floor[logistics.floorLevel];
    if (floorImpact && !floorImpact.custom) {
      low += floorImpact.low;
      high += floorImpact.high;
    }
  }

  if (logistics.accessMethod === "elevator") {
    const accessImpact = LOGISTICS_IMPACTS.access.elevator;
    low += accessImpact.low;
    high += accessImpact.high;
  }

  for (const parking of logistics.parking) {
    const parkingImpact = LOGISTICS_IMPACTS.parking[parking];
    if (parkingImpact) {
      low += parkingImpact.low;
      high += parkingImpact.high;
    }
  }

  if (logistics.timeline) {
    const timelineImpact = LOGISTICS_IMPACTS.timeline[logistics.timeline];
    low += timelineImpact.low;
    high += timelineImpact.high;
  }

  return {
    resultType: "ESTIMATE_RANGE",
    lowCents: low,
    highCents: high,
    customReasons: [],
    warnings,
  };
}

export function formatDollars(cents: number): string {
  return `$${(cents / 100).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function getEstimateStepCount(state: PlannerState): number {
  let steps = 6;
  if (state.serviceCore === "junk_only") steps = 5; // no add-ons step shown
  return steps;
}

export function getVisibleSteps(serviceCore: string | null): number[] {
  if (serviceCore === "junk_only") return [1, 2, 4, 5, 6];
  if (serviceCore === "cleaning_only") return [1, 2, 3, 5, 6];
  return [1, 2, 3, 4, 5, 6];
}
