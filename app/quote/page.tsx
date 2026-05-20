import PlannerShell from "@/components/planner/PlannerShell";
import Link from "next/link";
import { Layers, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Turnover Planner — Long Beach Turnover Crew",
  description:
    "Build your rental turnover scope, get a non-binding starting estimate, and request a coordinator-reviewed photo quote.",
};

export default function QuotePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Minimal header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Home</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <Layers className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-900">Turnover Planner</span>
          </div>
          <div className="w-20" /> {/* spacer */}
        </div>
      </div>

      {/* Planner intro banner */}
      <div className="bg-blue-600 text-white py-4 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-semibold">Build Your Turnover Scope in 60 Seconds</p>
          <p className="text-blue-200 text-xs mt-0.5">
            Choose what your rental needs, get a realistic starting range, and send photos so a real coordinator can confirm a firm quote. No automatic booking. No surprise job-day pricing.
          </p>
        </div>
      </div>

      <PlannerShell />
    </div>
  );
}
