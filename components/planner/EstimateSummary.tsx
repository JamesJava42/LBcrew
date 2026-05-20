"use client";

import { AlertTriangle, CheckCircle2 } from "lucide-react";
import type { PlannerState } from "@/lib/planner/types";
import { formatDollars } from "@/lib/planner/estimateTurnover";
import { UNIT_SIZE_LABELS, ADDON_IMPACTS } from "@/lib/planner/pricingConfig";

const SERVICE_LABELS = {
  total_turnover: "Total Turnover Package",
  cleaning_only: "Deep Move-Out Cleaning Only",
  junk_only: "Junk & Debris Haul-Away Only",
};

const JUNK_LABELS = {
  single_item: "Single Item",
  small_accumulation: "Small Accumulation",
  quarter_truck: "1/4 Truckload",
  half_truck: "1/2 Truckload",
  full_cleanout: "Full Cleanout",
  none: "None",
};

interface Props {
  state: PlannerState;
  compact?: boolean;
}

export default function EstimateSummary({ state, compact = false }: Props) {
  const { property, serviceCore, cleaningAddons, junkVolume, logistics, estimateResult } = state;

  const hasService = !!serviceCore;
  const hasUnit = !!property.unitSize;
  const isCustom = estimateResult?.resultType === "CUSTOM_QUOTE_REQUIRED";
  const isInvalid = estimateResult?.resultType === "INVALID_SCOPE";
  const hasRange = estimateResult?.resultType === "ESTIMATE_RANGE";

  if (compact) {
    // Mobile sticky bottom bar
    return (
      <div className="bg-white border-t border-gray-200 px-4 py-3 safe-area-bottom">
        {hasRange && estimateResult ? (
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Starting estimate range</p>
              <p className="text-lg font-bold text-blue-900">
                {formatDollars(estimateResult.lowCents)} – {formatDollars(estimateResult.highCents)}
              </p>
            </div>
            <p className="text-xs text-gray-400 text-right max-w-[140px]">Non-binding. Firm price after photo review.</p>
          </div>
        ) : isCustom ? (
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <p className="text-sm font-semibold text-amber-700">Custom quote required — photo review needed</p>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-gray-400">
            <div className="w-2 h-2 rounded-full bg-gray-300 animate-pulse" />
            <p className="text-sm">Complete steps to see estimate</p>
          </div>
        )}
      </div>
    );
  }

  // Full sidebar summary
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-900 px-5 py-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">Your Scope Summary</h3>
      </div>

      <div className="p-5 space-y-4">
        {/* Unit */}
        <SummaryRow
          label="Unit"
          value={hasUnit && property.unitSize ? `${UNIT_SIZE_LABELS[property.unitSize]}, ${property.bathrooms} bath` : "—"}
          active={hasUnit}
        />

        {/* Service */}
        <SummaryRow
          label="Service"
          value={hasService && serviceCore ? SERVICE_LABELS[serviceCore] : "—"}
          active={hasService}
        />

        {/* Add-ons */}
        {serviceCore !== "junk_only" && (
          <SummaryRow
            label="Add-ons"
            value={
              cleaningAddons.length > 0
                ? cleaningAddons.map((a) => ADDON_IMPACTS[a].label).join(", ")
                : "None selected"
            }
            active={cleaningAddons.length > 0}
          />
        )}

        {/* Junk */}
        {serviceCore !== "cleaning_only" && (
          <SummaryRow
            label="Junk Volume"
            value={junkVolume && junkVolume !== "none" ? JUNK_LABELS[junkVolume] : "—"}
            active={!!junkVolume && junkVolume !== "none"}
          />
        )}

        {/* Logistics */}
        {logistics.floorLevel && (
          <SummaryRow
            label="Access"
            value={`${logistics.floorLevel === "4th_plus" ? "4th+ Floor" : logistics.floorLevel.toUpperCase() + " Floor"}${logistics.accessMethod === "stairs_only" ? ", Stairs Only" : ""}`}
            active={true}
          />
        )}

        {/* Utilities warning */}
        {property.utilitiesOn === false && (
          <div className="flex gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700">Utilities are off — coordinator will note on quote.</p>
          </div>
        )}

        <div className="border-t border-gray-100 pt-4">
          {!estimateResult || (!hasService && !hasUnit) ? (
            <div className="text-center py-2">
              <p className="text-xs text-gray-400">Complete all steps to see your estimate</p>
              <div className="flex justify-center gap-1 mt-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full bg-gray-200 animate-pulse" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          ) : isCustom || isInvalid ? (
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <AlertTriangle className="w-8 h-8 text-amber-400" />
              </div>
              <p className="text-xs font-bold text-amber-700 mb-1">Custom Quote Required</p>
              <p className="text-xs text-amber-600">Photo review needed for accurate pricing</p>
            </div>
          ) : hasRange && estimateResult ? (
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-1">Starting estimate range</p>
              <p className="text-2xl font-bold text-blue-900">
                {formatDollars(estimateResult.lowCents)}
                <span className="text-blue-400 mx-1">—</span>
                {formatDollars(estimateResult.highCents)}
              </p>
              <p className="text-xs text-gray-400 mt-1 italic">Non-binding. Firm price after photo review.</p>
              <div className="mt-3 flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-xs text-emerald-600 font-medium">Estimate updated</span>
              </div>
            </div>
          ) : null}
        </div>

        <div className="bg-blue-50 rounded-xl p-3">
          <p className="text-xs text-blue-700 leading-relaxed text-center">
            <strong>No automatic booking.</strong> A coordinator reviews your photos and sends a firm quote by SMS or email before any service is scheduled.
          </p>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value, active }: { label: string; value: string; active: boolean }) {
  return (
    <div className="flex gap-3">
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider w-20 flex-shrink-0 pt-0.5">{label}</span>
      <span className={`text-sm leading-relaxed flex-1 ${active ? "text-gray-800 font-medium" : "text-gray-300"}`}>
        {value}
      </span>
    </div>
  );
}
