"use client";

import { useRef, useState } from "react";
import { Upload, MessageSquare, CheckSquare, AlertTriangle, X, Camera, Phone, Mail, User, Info } from "lucide-react";
import type { PlannerState } from "@/lib/planner/types";
import { formatDollars } from "@/lib/planner/estimateTurnover";
import { UNIT_SIZE_LABELS } from "@/lib/planner/pricingConfig";

interface Props {
  state: PlannerState;
  onChange: (updates: Partial<PlannerState>) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

const PREFERRED_CONTACT_OPTIONS = [
  { value: "sms" as const, label: "SMS / Text", icon: <MessageSquare className="w-4 h-4" /> },
  { value: "email" as const, label: "Email", icon: <Mail className="w-4 h-4" /> },
  { value: "phone" as const, label: "Phone Call", icon: <Phone className="w-4 h-4" /> },
];

const ACK_ITEMS = [
  {
    key: "nonBindingEstimate" as const,
    label: "I understand this planner generates a non-binding estimated baseline. My firm, guaranteed price will be delivered by SMS or email only after a real coordinator reviews my property photos.",
  },
  {
    key: "photoReviewRequired" as const,
    label: "I agree that photo review is required before any service can be scheduled.",
  },
  {
    key: "hiddenConditionsChangeOrder" as const,
    label: "I understand that hidden debris, unshown rooms, or undisclosed conditions require approval by digital change order before extra work begins.",
  },
  {
    key: "hazardousMaterialsExcluded" as const,
    label: "I confirm this property does not contain hazardous materials, biohazards, severe mold, pest infestation, or construction debris unless disclosed in my notes and photos.",
  },
];

export default function StepSummaryPhotoCapture({ state, onChange, onSubmit, isSubmitting }: Props) {
  const { customer, photos, acknowledgements, estimateResult, property, serviceCore, cleaningAddons, junkVolume, logistics } = state;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  const updateCustomer = (updates: Partial<typeof customer>) =>
    onChange({ customer: { ...customer, ...updates } });

  const updateAck = (key: keyof typeof acknowledgements) =>
    onChange({ acknowledgements: { ...acknowledgements, [key]: !acknowledgements[key] } });

  const allAcked = Object.values(acknowledgements).every(Boolean);
  const hasRequiredContact = customer.name.trim() && customer.phone.trim();
  const canSubmit = allAcked && hasRequiredContact;

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const newFiles = Array.from(files).filter((f) => f.type.startsWith("image/"));
    onChange({ photos: [...photos, ...newFiles] });
  };

  const removePhoto = (idx: number) => {
    const next = photos.filter((_, i) => i !== idx);
    onChange({ photos: next });
  };

  const isCustom = estimateResult?.resultType === "CUSTOM_QUOTE_REQUIRED";
  const isInvalid = estimateResult?.resultType === "INVALID_SCOPE";

  const smsBody = encodeURIComponent(
    `Hi! I just filled out the website planner for my ${property.unitSize ? UNIT_SIZE_LABELS[property.unitSize] : "rental"} in Long Beach. I need ${
      serviceCore === "total_turnover" ? "a Total Turnover Package" : serviceCore === "cleaning_only" ? "Deep Move-Out Cleaning" : "Junk & Debris Haul-Away"
    }. Here are my photos for quote review.`
  );
  const smsPhone = "5628263512";

  return (
    <div className="space-y-6">

      {/* Estimate Display */}
      {estimateResult && (
        <div className={`rounded-xl border-2 p-5 ${
          isCustom || isInvalid
            ? "border-amber-300 bg-amber-50"
            : "border-blue-200 bg-blue-50"
        }`}>
          {isCustom || isInvalid ? (
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-800 text-base mb-1">
                  Pending Photo Review — Custom Multi-Vendor Layout Required
                </p>
                <p className="text-sm text-amber-700 mb-3">
                  Your selected scope may involve heavy debris, unusual access, larger layout, utilities issue, or specialty vendor planning. Please upload photos or text them now so we can prepare a clear firm quote.
                </p>
                {(estimateResult.customReasons.length > 0) && (
                  <ul className="space-y-1">
                    {estimateResult.customReasons.map((r, i) => (
                      <li key={i} className="text-xs text-amber-700 flex gap-2">
                        <span className="text-amber-500 flex-shrink-0">•</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : (
            <div>
              <p className="text-xs font-semibold text-blue-500 uppercase tracking-wider mb-1">Estimated Starting Investment Range</p>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold text-blue-900">
                  {formatDollars(estimateResult.lowCents)}
                </span>
                <span className="text-xl text-blue-600 font-medium">—</span>
                <span className="text-3xl font-bold text-blue-900">
                  {formatDollars(estimateResult.highCents)}
                </span>
              </div>
              <p className="text-xs text-blue-600 italic">Non-binding starting estimate — not a guaranteed price</p>
              <div className="mt-3 p-3 bg-white/70 rounded-lg border border-blue-200">
                <p className="text-xs text-gray-600 leading-relaxed">
                  <strong>Why is this a range?</strong> Move-out jobs are completely unique. Heavy staining, unrepresented trash volumes, access constraints, and hidden debris can change labor times. We build firm, transparent quotes strictly after reviewing your photos — so there are no job-day surprises.
                </p>
              </div>
            </div>
          )}

          {estimateResult.warnings.length > 0 && (
            <div className="mt-3 space-y-2">
              {estimateResult.warnings.map((w, i) => (
                <div key={i} className="flex gap-2 p-2 bg-amber-100 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-800">{w}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Contact Info */}
      <div className="space-y-4">
        <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2">
          <User className="w-5 h-5 text-blue-600" />
          Your Contact Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={customer.name}
              onChange={(e) => updateCustomer({ name: e.target.value })}
              placeholder="Jane Smith"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={customer.phone}
              onChange={(e) => updateCustomer({ phone: e.target.value })}
              placeholder="(562) 555-0100"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={customer.email}
              onChange={(e) => updateCustomer({ email: e.target.value })}
              placeholder="jane@email.com"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code</label>
            <input
              type="text"
              value={customer.zipCode}
              onChange={(e) => updateCustomer({ zipCode: e.target.value })}
              placeholder="90802"
              maxLength={5}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Contact Method</label>
          <div className="flex flex-wrap gap-2">
            {PREFERRED_CONTACT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => updateCustomer({ preferredContact: opt.value })}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  customer.preferredContact === opt.value
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                }`}
              >
                {opt.icon}
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
          <textarea
            value={customer.notes}
            onChange={(e) => updateCustomer({ notes: e.target.value })}
            placeholder="Any specific concerns, access instructions, condition issues, or details the coordinator should know..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
          />
        </div>
      </div>

      {/* Photo Upload */}
      <div>
        <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2 mb-1">
          <Camera className="w-5 h-5 text-blue-600" />
          Property Photos
        </h3>
        <p className="text-sm text-gray-500 mb-3">
          Upload photos of kitchen, bathrooms, floors, junk/debris areas, and access paths. Photos help us deliver a fast, accurate firm quote.
        </p>

        {/* Drag-drop zone */}
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
            dragOver ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/30"
          }`}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && fileInputRef.current?.click()}
          aria-label="Upload photos"
        >
          <Upload className={`w-8 h-8 mx-auto mb-2 ${dragOver ? "text-blue-500" : "text-gray-400"}`} />
          <p className="text-sm font-medium text-gray-700">Drop photos here or tap to upload</p>
          <p className="text-xs text-gray-400 mt-1">Supports JPG, PNG, HEIC from camera roll</p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
            capture="environment"
          />
        </div>

        {photos.length > 0 && (
          <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-2">
            {photos.map((file, idx) => (
              <div key={idx} className="relative rounded-lg overflow-hidden aspect-square bg-gray-100 group">
                <img
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => removePhoto(idx)}
                  className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 focus:outline-none"
                  aria-label="Remove photo"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* SMS CTA */}
        <div className="mt-4 p-4 bg-gray-50 border border-gray-200 rounded-xl flex flex-col sm:flex-row sm:items-center gap-3">
          <MessageSquare className="w-5 h-5 text-green-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-800">Prefer to text photos directly?</p>
            <p className="text-xs text-gray-500 mt-0.5">Opens your SMS app with a pre-filled message</p>
          </div>
          <div className="flex flex-col gap-1 sm:items-end">
            <a
              href={`sms:+1${smsPhone}?&body=${smsBody}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              <MessageSquare className="w-4 h-4" />
              Text Photos for Quote
            </a>
            <span className="text-xs text-gray-400 text-center sm:text-right">
              or call/text: <strong className="text-gray-600">(562) 826-3512</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Acknowledgements */}
      <div>
        <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <CheckSquare className="w-5 h-5 text-blue-600" />
          Required Acknowledgements
        </h3>
        <div className="space-y-3">
          {ACK_ITEMS.map((item) => {
            const checked = acknowledgements[item.key];
            return (
              <button
                key={item.key}
                onClick={() => updateAck(item.key)}
                className={`w-full text-left p-4 rounded-xl border-2 flex gap-3 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
                  checked ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white hover:border-gray-300"
                }`}
                aria-checked={checked}
                role="checkbox"
              >
                <div className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 transition-all ${
                  checked ? "bg-blue-600 border-blue-600" : "border-gray-300 bg-white"
                }`}>
                  {checked && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{item.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Safety exclusions */}
      <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
        <div className="flex gap-2">
          <Info className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-gray-500 leading-relaxed">
            <strong>Service Exclusions:</strong> We do not handle hazardous materials, biohazards, chemicals, un-solidified paint, motor oil, severe mold remediation, pest-infested items, extreme hoarding conditions, or heavy construction/demolition debris unless a specialty vendor is explicitly quoted and approved.
          </p>
        </div>
      </div>

      {/* Submit */}
      <div className="space-y-3 pt-2">
        {!canSubmit && (
          <div className="text-xs text-gray-500 text-center">
            {!hasRequiredContact && "Please enter your name and phone number. "}
            {!allAcked && "Please confirm all acknowledgements above."}
          </div>
        )}
        <button
          onClick={onSubmit}
          disabled={!canSubmit || isSubmitting}
          className={`w-full py-4 px-6 rounded-xl text-base font-bold transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            canSubmit && !isSubmitting
              ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl active:scale-[0.98]"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Submitting Quote Request...
            </span>
          ) : (
            "Submit Form + Upload Photos Now"
          )}
        </button>
        <p className="text-xs text-gray-400 text-center leading-relaxed">
          This submits a quote request — not a booking. A coordinator will review your photos and send a firm price by SMS or email.
        </p>
      </div>
    </div>
  );
}
