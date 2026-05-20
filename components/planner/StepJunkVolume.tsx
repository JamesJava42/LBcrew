"use client";

import { Trash2, AlertCircle } from "lucide-react";
import type { PlannerState, JunkVolume } from "@/lib/planner/types";
import { JUNK_VOLUME_OPTIONS } from "@/lib/planner/pricingConfig";

interface Props {
  state: PlannerState;
  onChange: (updates: Partial<PlannerState>) => void;
}

const VOLUME_ICONS = ["📦", "🗃️", "🚛", "🚚", "⚠️"];

export default function StepJunkVolume({ state, onChange }: Props) {
  const { junkVolume } = state;

  const setVolume = (volume: JunkVolume) => onChange({ junkVolume: volume });

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500 -mt-2 mb-4">
        Select the closest description of the debris volume in the unit. This helps us plan the right haul-away crew and truck size.
      </p>

      <div className="space-y-3">
        {JUNK_VOLUME_OPTIONS.map((opt, idx) => {
          const isSelected = junkVolume === opt.value;
          const isCustom = opt.custom;

          return (
            <button
              key={opt.value}
              onClick={() => setVolume(opt.value)}
              className={`w-full text-left rounded-xl border-2 p-4 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                isSelected
                  ? isCustom
                    ? "border-amber-500 bg-amber-50 shadow-sm"
                    : "border-blue-600 bg-blue-50 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
              }`}
              aria-pressed={isSelected}
            >
              <div className="flex items-center gap-4">
                <div className={`text-2xl flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-lg ${
                  isSelected
                    ? isCustom ? "bg-amber-100" : "bg-blue-100"
                    : "bg-gray-100"
                }`}>
                  {VOLUME_ICONS[idx]}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`font-semibold text-sm ${
                      isSelected
                        ? isCustom ? "text-amber-800" : "text-blue-800"
                        : "text-gray-800"
                    }`}>
                      {opt.label}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      isSelected
                        ? isCustom
                          ? "bg-amber-200 text-amber-800"
                          : "bg-blue-200 text-blue-800"
                        : "bg-gray-100 text-gray-500"
                    }`}>
                      {opt.rangeImpact}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{opt.description}</p>
                </div>

                <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  isSelected
                    ? isCustom
                      ? "bg-amber-500 border-amber-500"
                      : "bg-blue-600 border-blue-600"
                    : "border-gray-300"
                }`}>
                  {isSelected && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {junkVolume === "full_cleanout" && (
        <div className="flex gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl" role="alert">
          <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-800">
            <strong>Custom Quote Required:</strong> Your selected scope may involve heavy debris, unusual access, larger layout, or specialty vendor planning. Numeric estimates are hidden for full cleanouts.{" "}
            <span className="font-medium">Please upload photos so we can prepare a clear firm quote.</span>
          </div>
        </div>
      )}

      <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
        <div className="flex items-start gap-2">
          <Trash2 className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-gray-500 leading-relaxed">
            <strong>Not sure?</strong> Underestimating volume is the most common issue. When in doubt, size up — the coordinator will review your photos and adjust accordingly. No surprise charges without your approval.
          </p>
        </div>
      </div>
    </div>
  );
}
