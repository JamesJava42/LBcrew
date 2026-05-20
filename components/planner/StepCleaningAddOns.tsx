"use client";

import { useState } from "react";
import { Flame, Thermometer, Grid3x3, Blinds, PawPrint, AlertTriangle, ChevronDown } from "lucide-react";
import type { PlannerState, CleaningAddon } from "@/lib/planner/types";
import { ADDON_IMPACTS } from "@/lib/planner/pricingConfig";
import { formatDollars } from "@/lib/planner/estimateTurnover";

interface Props {
  state: PlannerState;
  onChange: (updates: Partial<PlannerState>) => void;
}

const ADDON_ICONS: Record<CleaningAddon, React.ReactNode> = {
  oven: <Flame className="w-5 h-5" />,
  fridge: <Thermometer className="w-5 h-5" />,
  cabinets: <Grid3x3 className="w-5 h-5" />,
  blinds_tracks: <Blinds className="w-5 h-5" />,
  pet_hair: <PawPrint className="w-5 h-5" />,
  heavy_soil: <AlertTriangle className="w-5 h-5" />,
};

const ADDON_ORDER: CleaningAddon[] = ["oven", "fridge", "cabinets", "blinds_tracks", "pet_hair", "heavy_soil"];

function AddonCard({
  addon,
  selected,
  onToggle,
}: {
  addon: CleaningAddon;
  selected: boolean;
  onToggle: (addon: CleaningAddon) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const info = ADDON_IMPACTS[addon];
  const isHeavySoil = addon === "heavy_soil";
  const priceText =
    info.low === info.high
      ? `+${formatDollars(info.low)}`
      : `+${formatDollars(info.low)} – +${formatDollars(info.high)}`;

  return (
    <div
      className={`rounded-xl border-2 transition-all duration-150 ${
        selected
          ? isHeavySoil
            ? "border-amber-500 bg-amber-50"
            : "border-blue-600 bg-blue-50"
          : "border-gray-200 bg-white"
      }`}
    >
      <div className="p-4">
        <div className="flex items-center gap-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(addon)}
            className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
              selected
                ? isHeavySoil
                  ? "bg-amber-500 border-amber-500"
                  : "bg-blue-600 border-blue-600"
                : "border-gray-300 bg-white hover:border-gray-400"
            }`}
            aria-checked={selected}
            role="checkbox"
            aria-label={`Add ${info.label}`}
          >
            {selected && (
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>

          {/* Icon */}
          <div className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center ${
            selected
              ? isHeavySoil ? "bg-amber-100 text-amber-600" : "bg-blue-100 text-blue-600"
              : "bg-gray-100 text-gray-500"
          }`}>
            {ADDON_ICONS[addon]}
          </div>

          {/* Label + Price */}
          <div className="flex-1 min-w-0" onClick={() => onToggle(addon)}>
            <p className={`text-sm font-semibold leading-tight cursor-pointer ${
              selected ? isHeavySoil ? "text-amber-800" : "text-blue-800" : "text-gray-800"
            }`}>
              {info.label}
            </p>
            <p className={`text-xs font-medium mt-0.5 ${
              selected ? isHeavySoil ? "text-amber-600" : "text-blue-600" : "text-gray-500"
            }`}>
              {priceText} to estimate
            </p>
          </div>

          {/* Why we ask toggle */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
            aria-expanded={expanded}
            aria-label="Why we ask"
          >
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`} />
          </button>
        </div>

        {expanded && (
          <div className="mt-3 ml-8 pl-2 border-l-2 border-gray-200">
            <p className="text-xs text-gray-500 leading-relaxed">{info.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function StepCleaningAddOns({ state, onChange }: Props) {
  const { cleaningAddons } = state;

  const toggleAddon = (addon: CleaningAddon) => {
    const next = cleaningAddons.includes(addon)
      ? cleaningAddons.filter((a) => a !== addon)
      : [...cleaningAddons, addon];
    onChange({ cleaningAddons: next });
  };

  const totalLow = cleaningAddons.reduce((sum, a) => sum + ADDON_IMPACTS[a].low, 0);
  const totalHigh = cleaningAddons.reduce((sum, a) => sum + ADDON_IMPACTS[a].high, 0);
  const hasAddons = cleaningAddons.length > 0;

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500 -mt-2 mb-4">
        Customize the deep cleaning scope based on your unit's condition. Each add-on targets a common inspection failure point. Skip any that don't apply.
      </p>

      <div className="space-y-3">
        {ADDON_ORDER.map((addon) => (
          <AddonCard
            key={addon}
            addon={addon}
            selected={cleaningAddons.includes(addon)}
            onToggle={toggleAddon}
          />
        ))}
      </div>

      {hasAddons && (
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 font-medium">
              {cleaningAddons.length} add-on{cleaningAddons.length > 1 ? "s" : ""} selected
            </span>
            <span className="text-sm font-bold text-gray-900">
              +{formatDollars(totalLow)}{totalLow !== totalHigh ? ` – +${formatDollars(totalHigh)}` : ""} to estimate
            </span>
          </div>
        </div>
      )}

      {!hasAddons && (
        <p className="text-xs text-gray-400 text-center pt-2">
          No add-ons selected — base cleaning scope only. You can select any above.
        </p>
      )}
    </div>
  );
}
