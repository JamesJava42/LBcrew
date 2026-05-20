"use client";

import { Building2, Car, Clock, Info } from "lucide-react";
import type { PlannerState, FloorLevel, AccessMethod, ParkingType, Timeline } from "@/lib/planner/types";

interface Props {
  state: PlannerState;
  onChange: (updates: Partial<PlannerState>) => void;
}

const FLOOR_OPTIONS: Array<{ value: FloorLevel; label: string; note?: string }> = [
  { value: "1st", label: "Ground / 1st Floor" },
  { value: "2nd", label: "2nd Floor" },
  { value: "3rd", label: "3rd Floor" },
  { value: "4th_plus", label: "4th Floor or Higher", note: "May require custom quote" },
];

const ACCESS_OPTIONS: Array<{ value: AccessMethod; label: string; sub: string }> = [
  { value: "elevator", label: "Elevator Available", sub: "Building has a working elevator" },
  { value: "stairs_only", label: "Stairs Only", sub: "No elevator — all crews use stairs" },
];

const PARKING_OPTIONS: Array<{ value: ParkingType; label: string; sub: string }> = [
  { value: "driveway_loading", label: "Dedicated Driveway / Loading Zone", sub: "Direct access for large trucks" },
  { value: "street_parking", label: "Street Parking Only", sub: "Crews park and carry from the street" },
  { value: "loading_dock", label: "Commercial Loading Dock", sub: "Building has a managed loading dock" },
];

const TIMELINE_OPTIONS: Array<{ value: Timeline; label: string; sub: string; highlight?: boolean }> = [
  {
    value: "standard",
    label: "Standard Booking",
    sub: "3+ days out — preferred for scheduling flexibility",
  },
  {
    value: "urgent",
    label: "Next-Day / Same-Day Urgent",
    sub: "+$50 priority handling fee added to estimate",
    highlight: true,
  },
];

export default function StepLogistics({ state, onChange }: Props) {
  const { logistics } = state;

  const setFloor = (floorLevel: FloorLevel) =>
    onChange({ logistics: { ...logistics, floorLevel } });

  const setAccess = (accessMethod: AccessMethod) =>
    onChange({ logistics: { ...logistics, accessMethod } });

  const toggleParking = (p: ParkingType) => {
    const next = logistics.parking.includes(p)
      ? logistics.parking.filter((x) => x !== p)
      : [...logistics.parking, p];
    onChange({ logistics: { ...logistics, parking: next } });
  };

  const setTimeline = (timeline: Timeline) =>
    onChange({ logistics: { ...logistics, timeline } });

  return (
    <div className="space-y-8">
      <p className="text-sm text-gray-500 -mt-2">
        These details affect labor time and crew coordination. They're factored into the starting estimate and help match the right vendor team.
      </p>

      {/* Floor Level */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Building2 className="w-5 h-5 text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">Floor Level</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {FLOOR_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFloor(opt.value)}
              className={`relative py-3 px-3 rounded-xl border-2 text-center text-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                logistics.floorLevel === opt.value
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
              aria-pressed={logistics.floorLevel === opt.value}
            >
              <span className={`font-semibold block ${logistics.floorLevel === opt.value ? "text-blue-700" : "text-gray-800"}`}>
                {opt.label}
              </span>
              {opt.note && (
                <span className="text-xs text-amber-600 mt-0.5 block">{opt.note}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Access Method */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Building2 className="w-5 h-5 text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">Access Method</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ACCESS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setAccess(opt.value)}
              className={`py-4 px-4 rounded-xl border-2 text-left transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                logistics.accessMethod === opt.value
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
              aria-pressed={logistics.accessMethod === opt.value}
            >
              <span className={`font-semibold text-sm block ${logistics.accessMethod === opt.value ? "text-blue-700" : "text-gray-800"}`}>
                {opt.label}
              </span>
              <span className="text-xs text-gray-500 mt-0.5 block">{opt.sub}</span>
            </button>
          ))}
        </div>
        {logistics.floorLevel !== "1st" && logistics.accessMethod === "stairs_only" && (
          <div className="mt-2 flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <Info className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700">
              Stairs-only above ground floor increases labor time. This is factored into your starting estimate range.
            </p>
          </div>
        )}
      </div>

      {/* Parking */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Car className="w-5 h-5 text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">Parking / Loading Access</h3>
          <span className="text-xs text-gray-400">(select all that apply)</span>
        </div>
        <div className="space-y-2">
          {PARKING_OPTIONS.map((opt) => {
            const isSelected = logistics.parking.includes(opt.value);
            return (
              <button
                key={opt.value}
                onClick={() => toggleParking(opt.value)}
                className={`w-full text-left py-3 px-4 rounded-xl border-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center gap-3 ${
                  isSelected ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"
                }`}
                aria-checked={isSelected}
                role="checkbox"
              >
                <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  isSelected ? "bg-blue-600 border-blue-600" : "border-gray-300 bg-white"
                }`}>
                  {isSelected && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <div>
                  <span className={`text-sm font-semibold block ${isSelected ? "text-blue-800" : "text-gray-800"}`}>
                    {opt.label}
                  </span>
                  <span className="text-xs text-gray-500">{opt.sub}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Timeline */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-5 h-5 text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">Service Timeline</h3>
        </div>
        <div className="space-y-3">
          {TIMELINE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setTimeline(opt.value)}
              className={`w-full text-left py-4 px-4 rounded-xl border-2 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                logistics.timeline === opt.value
                  ? opt.highlight
                    ? "border-orange-500 bg-orange-50"
                    : "border-blue-600 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
              aria-pressed={logistics.timeline === opt.value}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className={`text-sm font-semibold block ${
                    logistics.timeline === opt.value
                      ? opt.highlight ? "text-orange-800" : "text-blue-800"
                      : "text-gray-800"
                  }`}>
                    {opt.label}
                  </span>
                  <span className="text-xs text-gray-500 mt-0.5 block">{opt.sub}</span>
                </div>
                {opt.highlight && (
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold flex-shrink-0 ml-2 ${
                    logistics.timeline === opt.value
                      ? "bg-orange-200 text-orange-800"
                      : "bg-gray-100 text-gray-500"
                  }`}>
                    +$50
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 bg-gray-50 rounded-lg border border-gray-100 text-xs text-gray-500 leading-relaxed">
        <strong>Note:</strong> These are estimator adjustments only. Final pricing still depends on photos and vendor availability at time of quote.
      </div>
    </div>
  );
}
