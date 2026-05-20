import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { appendQuoteRequest, type QuoteSheetRow } from "@/lib/google-sheets";
import { sendOperatorNotification, sendCustomerConfirmation } from "@/lib/gmail";
import type { PlannerState } from "@/lib/planner/types";
import { estimatePlanner, formatDollars } from "@/lib/planner/estimateTurnover";
import { UNIT_SIZE_LABELS } from "@/lib/planner/pricingConfig";

const SERVICE_LABELS: Record<string, string> = {
  total_turnover: "Total Turnover Package",
  cleaning_only: "Deep Move-Out Cleaning Only",
  junk_only: "Junk & Debris Haul-Away Only",
};

const JUNK_LABELS: Record<string, string> = {
  single_item: "Single Item",
  small_accumulation: "Small Accumulation",
  quarter_truck: "1/4 Truckload",
  half_truck: "1/2 Truckload",
  full_cleanout: "Full Unit Cleanout",
  none: "None",
};

const ADDON_LABELS: Record<string, string> = {
  oven: "Interior Oven Deep Scrub",
  fridge: "Interior Refrigerator Sanitization",
  cabinets: "Interior Cabinet/Drawer Wipe-out",
  blinds_tracks: "Blinds & Window Tracks",
  pet_hair: "Pet Hair Remediation",
  heavy_soil: "Heavy Soil / Extreme Build-up",
};

export async function POST(req: NextRequest) {
  let body: {
    state: PlannerState;
    photos: Array<{ name: string; type: string; base64: string }>;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { state, photos = [] } = body;

  // Server-side re-validation of estimate (never trust client price)
  const estimate = estimatePlanner(state);

  const requestId = randomUUID().split("-")[0].toUpperCase();
  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "America/Los_Angeles",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const unitSizeLabel = state.property.unitSize
    ? UNIT_SIZE_LABELS[state.property.unitSize]
    : "Unknown";

  const row: QuoteSheetRow = {
    requestId,
    submittedAt,
    status: "New Request",
    customerName: state.customer.name,
    customerPhone: state.customer.phone,
    customerEmail: state.customer.email,
    preferredContact: state.customer.preferredContact,
    zipCode: state.customer.zipCode,
    unitSize: unitSizeLabel,
    bathrooms: String(state.property.bathrooms),
    unitEmpty: state.property.unitEmpty ? "Yes" : "No",
    utilitiesOn: state.property.utilitiesOn ? "Yes" : state.property.utilitiesOn === false ? "No ⚠️" : "Not specified",
    serviceCore: state.serviceCore ? SERVICE_LABELS[state.serviceCore] ?? state.serviceCore : "Not specified",
    cleaningAddons:
      state.cleaningAddons.length > 0
        ? state.cleaningAddons.map((a) => ADDON_LABELS[a] ?? a).join(" | ")
        : "None",
    junkVolume: state.junkVolume ? JUNK_LABELS[state.junkVolume] ?? state.junkVolume : "N/A",
    floorLevel: state.logistics.floorLevel ?? "Not specified",
    accessMethod: state.logistics.accessMethod === "stairs_only" ? "Stairs Only" : "Elevator Available",
    parking: state.logistics.parking.join(", ") || "Not specified",
    timeline: state.logistics.timeline === "urgent" ? "Next-Day / Same-Day Urgent" : "Standard (3+ days)",
    estimateResultType: estimate.resultType,
    estimateLow:
      estimate.resultType === "ESTIMATE_RANGE"
        ? String(estimate.lowCents / 100)
        : "",
    estimateHigh:
      estimate.resultType === "ESTIMATE_RANGE"
        ? String(estimate.highCents / 100)
        : "",
    customReasons: estimate.customReasons.join(" | "),
    warnings: estimate.warnings.join(" | "),
    notes: state.customer.notes,
    photoCount: String(photos.length),
  };

  // Convert base64 photo strings to Buffers for email attachments
  const photoAttachments = photos.slice(0, 10).map((p, i) => ({
    filename: p.name || `photo-${i + 1}.jpg`,
    content: Buffer.from(p.base64, "base64"),
    contentType: p.type || "image/jpeg",
  }));

  // Fire both integrations concurrently; don't fail the request if one errors
  const [sheetsResult, emailResult] = await Promise.allSettled([
    appendQuoteRequest(row),
    sendOperatorNotification(row, photoAttachments),
  ]);

  if (sheetsResult.status === "rejected") {
    console.error("[quote-request] Google Sheets error:", sheetsResult.reason);
  }
  if (emailResult.status === "rejected") {
    console.error("[quote-request] Gmail error:", emailResult.reason);
  }

  // Send customer confirmation if email provided (best effort)
  if (state.customer.email) {
    sendCustomerConfirmation(state.customer.email, state.customer.name, requestId).catch(
      (e) => console.error("[quote-request] Customer confirmation error:", e)
    );
  }

  return NextResponse.json({ success: true, requestId });
}
