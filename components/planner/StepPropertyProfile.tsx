"use client";

import { Home, Bath, Package, Zap, AlertTriangle } from "lucide-react";
import type { PlannerState, UnitSize } from "@/lib/planner/types";

interface Props {
  state: PlannerState;
  onChange: (updates: Partial<PlannerState>) => void;
}

const UNIT_OPTIONS: Array<{ value: UnitSize; label: string; sub: string }> = [
  { value: "studio", label: "Studio", sub: "Open layout, 1 room" },
  { value: "1_bedroom", label: "1 Bedroom", sub: "Living area + 1 bed" },
  { value: "2_bedroom", label: "2 Bedrooms", sub: "Living area + 2 beds" },
  { value: "3_bedroom", label: "3 Bedrooms", sub: "Living area + 3 beds" },
  { value: "4_plus", label: "4+ / Entire House", sub: "Large home or multi-room" },
];

const BATHROOM_OPTIONS = [1, 1.5, 2, 2.5, 3];

export default function StepPropertyProfile({ state, onChange }: Props) {
  const { property } = state;

  const setUnit = (unitSize: UnitSize) =>
    onChange({ property: { ...property, unitSize } });

  const setBath = (bathrooms: number) =>
    onChange({ property: { ...property, bathrooms } });

  const setEmpty = (unitEmpty: boolean) =>
    onChange({ property: { ...property, unitEmpty } });

  const setUtilities = (utilitiesOn: boolean) =>
    onChange({ property: { ...property, utilitiesOn } });

  const showUtilityWarning = property.utilitiesOn === false;

  return (
    <div className="space-y-8">
      {/* Unit Size */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Home className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Unit Size</h3>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Select the closest layout. If this is a house, multi-unit, or unusual layout, choose 4+ / Entire House.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {UNIT_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setUnit(opt.value)}
              className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-150 text-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                property.unitSize === opt.value
                  ? "border-blue-600 bg-blue-50 shadow-sm"
                  : "border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/30"
              }`}
              aria-pressed={property.unitSize === opt.value}
            >
              <span className={`text-sm font-semibold ${property.unitSize === opt.value ? "text-blue-700" : "text-gray-800"}`}>
                {opt.label}
              </span>
              <span className="text-xs text-gray-400 mt-0.5 leading-tight">{opt.sub}</span>
              {property.unitSize === opt.value && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Bath className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Bathrooms</h3>
        </div>
        <p className="text-sm text-gray-500 mb-4">Select the number of bathrooms in the unit.</p>
        <div className="flex flex-wrap gap-3">
          {BATHROOM_OPTIONS.map((n) => (
            <button
              key={n}
              onClick={() => setBath(n)}
              className={`w-16 h-12 rounded-lg border-2 text-sm font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                property.bathrooms === n
                  ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                  : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
              }`}
              aria-pressed={property.bathrooms === n}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => setBath(3.5)}
            className={`px-4 h-12 rounded-lg border-2 text-sm font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              property.bathrooms > 3
                ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
            }`}
          >
            3+
          </button>
        </div>
      </div>

      {/* Unit Empty */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Package className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Is the unit completely empty?</h3>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Cleaning-only service requires the space to be cleared of furniture, trash, and personal items.
        </p>
        <div className="flex gap-3">
          {[
            { value: true, label: "Yes — Fully Cleared" },
            { value: false, label: "No — Items Remain" },
          ].map((opt) => (
            <button
              key={String(opt.value)}
              onClick={() => setEmpty(opt.value)}
              className={`flex-1 py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                property.unitEmpty === opt.value
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
              }`}
              aria-pressed={property.unitEmpty === opt.value}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Utilities */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Zap className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">Are water and electricity currently on?</h3>
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Deep cleaning partners require running water and working electricity for normal service.
        </p>
        <div className="flex gap-3">
          {[
            { value: true, label: "Yes — Utilities On" },
            { value: false, label: "No — Utilities Off" },
          ].map((opt) => (
            <button
              key={String(opt.value)}
              onClick={() => setUtilities(opt.value)}
              className={`flex-1 py-3 px-4 rounded-xl border-2 text-sm font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                property.utilitiesOn === opt.value
                  ? opt.value
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-amber-500 bg-amber-50 text-amber-700"
                  : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
              }`}
              aria-pressed={property.utilitiesOn === opt.value}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {showUtilityWarning && (
          <div className="mt-4 flex gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl" role="alert">
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              <strong>Utilities Warning:</strong> Cleaning partners require operational power and running water to complete deep clean scrubs. If utilities are off, generator coordination, alternative scheduling, or revised scope may apply. This will be flagged on your quote request.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
