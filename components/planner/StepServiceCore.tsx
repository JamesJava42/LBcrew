"use client";

import { Layers, Sparkles, Truck, AlertTriangle } from "lucide-react";
import type { PlannerState, ServiceCore } from "@/lib/planner/types";

interface Props {
  state: PlannerState;
  onChange: (updates: Partial<PlannerState>) => void;
}

const SERVICE_OPTIONS: Array<{
  value: ServiceCore;
  label: string;
  badge?: string;
  icon: React.ReactNode;
  description: string;
  whenList: string[];
  color: string;
}> = [
  {
    value: "total_turnover",
    label: "Total Turnover Package",
    badge: "Most Popular",
    icon: <Layers className="w-6 h-6" />,
    description:
      "We coordinate the junk removal crew first, the deep cleaning crew second, and deliver comprehensive photo documentation at the end. One point of contact, one invoice.",
    whenList: [
      "Tenant left furniture or junk",
      "Landlord needs full turnover proof",
      "Property manager wants one coordinated vendor window",
    ],
    color: "blue",
  },
  {
    value: "cleaning_only",
    label: "Deep Move-Out Cleaning Only",
    icon: <Sparkles className="w-6 h-6" />,
    description:
      "For units that are already 100% cleared of trash, furniture, and personal items. Pure deep-cleaning from wall to wall.",
    whenList: [
      "Unit is already completely empty",
      "Customer only needs inspection-ready cleaning",
      "No hauling or debris removal required",
    ],
    color: "emerald",
  },
  {
    value: "junk_only",
    label: "Junk & Debris Haul-Away Only",
    icon: <Truck className="w-6 h-6" />,
    description:
      "For empty spaces that just have leftover furniture, mattresses, tenant trash, or boxes that need immediate clearing.",
    whenList: [
      "Customer only wants removal",
      "Cleaning will be handled separately",
      "Large debris blocks the turnover process",
    ],
    color: "orange",
  },
];

const COLOR_CLASSES = {
  blue: {
    selected: "border-blue-600 bg-blue-50",
    icon: "bg-blue-100 text-blue-600",
    badge: "bg-blue-600 text-white",
    check: "bg-blue-600",
    heading: "text-blue-700",
    bullet: "bg-blue-500",
  },
  emerald: {
    selected: "border-emerald-600 bg-emerald-50",
    icon: "bg-emerald-100 text-emerald-600",
    badge: "bg-emerald-600 text-white",
    check: "bg-emerald-600",
    heading: "text-emerald-700",
    bullet: "bg-emerald-500",
  },
  orange: {
    selected: "border-orange-500 bg-orange-50",
    icon: "bg-orange-100 text-orange-600",
    badge: "bg-orange-500 text-white",
    check: "bg-orange-500",
    heading: "text-orange-700",
    bullet: "bg-orange-500",
  },
};

export default function StepServiceCore({ state, onChange }: Props) {
  const { serviceCore, property } = state;

  const setService = (core: ServiceCore) => {
    // Reset addons and junk volume when switching service
    onChange({ serviceCore: core, cleaningAddons: [], junkVolume: core === "cleaning_only" ? "none" : null });
  };

  const showCleaningWarning =
    serviceCore === "cleaning_only" && property.unitEmpty === false;

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500 -mt-2 mb-2">
        Choose the operational framework for your rental turnover. This determines which service steps apply.
      </p>

      {SERVICE_OPTIONS.map((opt) => {
        const colors = COLOR_CLASSES[opt.color as keyof typeof COLOR_CLASSES];
        const isSelected = serviceCore === opt.value;

        return (
          <button
            key={opt.value}
            onClick={() => setService(opt.value)}
            className={`w-full text-left rounded-xl border-2 p-5 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
              isSelected
                ? `${colors.selected} shadow-sm`
                : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
            }`}
            aria-pressed={isSelected}
          >
            <div className="flex items-start gap-4">
              <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${isSelected ? colors.icon : "bg-gray-100 text-gray-500"}`}>
                {opt.icon}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className={`font-bold text-base ${isSelected ? colors.heading : "text-gray-900"}`}>
                    {opt.label}
                  </span>
                  {opt.badge && (
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${isSelected ? colors.badge : "bg-gray-100 text-gray-600"}`}>
                      {opt.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed">{opt.description}</p>
                <div className="space-y-1">
                  {opt.whenList.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isSelected ? colors.bullet : "bg-gray-400"}`} />
                      <span className="text-xs text-gray-500">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                isSelected ? `${colors.check} border-transparent` : "border-gray-300 bg-white"
              }`}>
                {isSelected && (
                  <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </div>
          </button>
        );
      })}

      {showCleaningWarning && (
        <div className="flex gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl" role="alert">
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-800">
            <strong>Scope Conflict:</strong> This unit may not qualify for cleaning-only service because it is not fully cleared. Consider choosing the{" "}
            <button className="font-semibold underline" onClick={() => setService("total_turnover")}>
              Total Turnover Package
            </button>{" "}
            or{" "}
            <button className="font-semibold underline" onClick={() => setService("junk_only")}>
              Junk & Debris Haul-Away
            </button>{" "}
            first.
          </div>
        </div>
      )}
    </div>
  );
}
