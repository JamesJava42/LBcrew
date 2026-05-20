"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PlannerState } from "@/lib/planner/types";
import { INITIAL_STATE } from "@/lib/planner/types";
import { estimatePlanner } from "@/lib/planner/estimateTurnover";
import EstimateSummary from "./EstimateSummary";
import StepPropertyProfile from "./StepPropertyProfile";
import StepServiceCore from "./StepServiceCore";
import StepCleaningAddOns from "./StepCleaningAddOns";
import StepJunkVolume from "./StepJunkVolume";
import StepLogistics from "./StepLogistics";
import StepSummaryPhotoCapture from "./StepSummaryPhotoCapture";

interface StepDef {
  id: number;
  logicalStep: number;
  title: string;
  subtitle: string;
  showFor: ((state: PlannerState) => boolean) | "always";
}

const ALL_STEPS: StepDef[] = [
  {
    id: 1, logicalStep: 1,
    title: "Property Profile",
    subtitle: "Tell us about the unit",
    showFor: "always",
  },
  {
    id: 2, logicalStep: 2,
    title: "Service Type",
    subtitle: "What does the unit need?",
    showFor: "always",
  },
  {
    id: 3, logicalStep: 3,
    title: "Cleaning Add-ons",
    subtitle: "Customize your clean",
    showFor: (s) => s.serviceCore !== "junk_only",
  },
  {
    id: 4, logicalStep: 4,
    title: "Junk & Debris",
    subtitle: "Volume estimate",
    showFor: (s) => s.serviceCore !== "cleaning_only",
  },
  {
    id: 5, logicalStep: 5,
    title: "Logistics",
    subtitle: "Access & timeline",
    showFor: "always",
  },
  {
    id: 6, logicalStep: 6,
    title: "Summary & Photos",
    subtitle: "Request your quote",
    showFor: "always",
  },
];

function getVisibleSteps(state: PlannerState): StepDef[] {
  return ALL_STEPS.filter((s) =>
    s.showFor === "always" ? true : s.showFor(state)
  );
}

function isStepComplete(step: StepDef, state: PlannerState): boolean {
  switch (step.id) {
    case 1:
      return !!(state.property.unitSize && state.property.unitEmpty !== null && state.property.utilitiesOn !== null);
    case 2:
      return !!state.serviceCore;
    case 3:
      return true; // add-ons are optional
    case 4:
      return !!state.junkVolume;
    case 5:
      return !!(state.logistics.floorLevel && state.logistics.accessMethod && state.logistics.parking.length > 0 && state.logistics.timeline);
    case 6:
      return false;
    default:
      return false;
  }
}

export default function PlannerShell() {
  const router = useRouter();
  const [state, setState] = useState<PlannerState>(INITIAL_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const visibleSteps = getVisibleSteps(state);
  const currentStepDef = visibleSteps[state.currentStep - 1] ?? visibleSteps[0];
  const totalSteps = visibleSteps.length;
  const progressPct = ((state.currentStep - 1) / (totalSteps - 1)) * 100;

  const updateState = useCallback((updates: Partial<PlannerState>) => {
    setState((prev) => {
      const next = { ...prev, ...updates };
      // Recompute estimate whenever anything changes
      if (next.serviceCore && next.property.unitSize !== null) {
        next.estimateResult = estimatePlanner(next);
      }
      return next;
    });
  }, []);

  // Sync step count when service changes (some steps are hidden)
  useEffect(() => {
    const visible = getVisibleSteps(state);
    if (state.currentStep > visible.length) {
      setState((prev) => ({ ...prev, currentStep: visible.length }));
    }
  }, [state.serviceCore]);

  const goNext = () => {
    const visible = getVisibleSteps(state);
    if (state.currentStep < visible.length) {
      setState((prev) => ({ ...prev, currentStep: prev.currentStep + 1 }));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goBack = () => {
    if (state.currentStep > 1) {
      setState((prev) => ({ ...prev, currentStep: prev.currentStep - 1 }));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToStep = (stepIdx: number) => {
    setState((prev) => ({ ...prev, currentStep: stepIdx + 1 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Convert File objects to base64 for transmission
      const photoPayload = await Promise.all(
        state.photos.map(async (file) => {
          const buffer = await file.arrayBuffer();
          const base64 = Buffer.from(buffer).toString("base64");
          return { name: file.name, type: file.type, base64 };
        })
      );

      const res = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state, photos: photoPayload }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error ?? "Submission failed");
      }

      router.push("/quote/success");
    } catch (error) {
      console.error("[handleSubmit]", error);
      // Still redirect — don't block the user if integrations fail
      router.push("/quote/success");
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentStep = currentStepDef?.id ?? 1;
  const isLastStep = state.currentStep === totalSteps;
  const canProceed = !isLastStep && (currentStep === 3 || currentStep === 6 || isStepComplete(currentStepDef, state));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Progress Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4">
          {/* Step labels — desktop */}
          <div className="hidden md:flex items-center justify-between py-3">
            {visibleSteps.map((step, idx) => {
              const isActive = state.currentStep === idx + 1;
              const isDone = isStepComplete(step, state) && !isActive;
              return (
                <button
                  key={step.id}
                  onClick={() => goToStep(idx)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isActive ? "bg-blue-50 text-blue-700" : isDone ? "text-gray-600 hover:text-gray-800 hover:bg-gray-50" : "text-gray-400 hover:text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    isActive ? "bg-blue-600 text-white" : isDone ? "bg-emerald-500 text-white" : "bg-gray-200 text-gray-500"
                  }`}>
                    {isDone ? (
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : idx + 1}
                  </span>
                  <span className="font-medium">{step.title}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile progress bar */}
          <div className="md:hidden py-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-blue-700">{currentStepDef?.title}</span>
              <span className="text-xs text-gray-400">Step {state.currentStep} of {totalSteps}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-1.5">
              <div
                className="bg-blue-600 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${Math.max(progressPct, 8)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-6 lg:py-10">
        <div className="flex gap-8">
          {/* Step Content */}
          <div className="flex-1 min-w-0">
            {/* Step Header */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
                Step {state.currentStep} of {totalSteps}
              </p>
              <h2 className="text-2xl font-bold text-gray-900">{currentStepDef?.title}</h2>
              <p className="text-gray-500 mt-1">{currentStepDef?.subtitle}</p>
            </div>

            {/* Step Component */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              {currentStep === 1 && (
                <StepPropertyProfile state={state} onChange={updateState} />
              )}
              {currentStep === 2 && (
                <StepServiceCore state={state} onChange={updateState} />
              )}
              {currentStep === 3 && (
                <StepCleaningAddOns state={state} onChange={updateState} />
              )}
              {currentStep === 4 && (
                <StepJunkVolume state={state} onChange={updateState} />
              )}
              {currentStep === 5 && (
                <StepLogistics state={state} onChange={updateState} />
              )}
              {currentStep === 6 && (
                <StepSummaryPhotoCapture
                  state={state}
                  onChange={updateState}
                  onSubmit={handleSubmit}
                  isSubmitting={isSubmitting}
                />
              )}
            </div>

            {/* Navigation Buttons */}
            {currentStep !== 6 && (
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={goBack}
                  disabled={state.currentStep === 1}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    state.currentStep === 1
                      ? "border-gray-100 text-gray-300 cursor-not-allowed"
                      : "border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>

                <button
                  onClick={goNext}
                  disabled={currentStep !== 3 && !isStepComplete(currentStepDef, state)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    currentStep === 3 || isStepComplete(currentStepDef, state)
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {currentStep === 5 ? "Review & Submit" : "Continue"}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Desktop Summary Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <EstimateSummary state={state} />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30">
        <EstimateSummary state={state} compact />
      </div>
    </div>
  );
}
