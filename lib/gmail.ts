import nodemailer from "nodemailer";
import type { QuoteSheetRow } from "./google-sheets";

const OPERATOR_PHONE = "(562) 826-3512";
const OPERATOR_EMAIL = process.env.GMAIL_USER ?? "";

function formatEstimate(row: QuoteSheetRow): string {
  if (row.estimateResultType === "ESTIMATE_RANGE") {
    return `$${row.estimateLow} – $${row.estimateHigh} (Starting range, non-binding)`;
  }
  if (row.estimateResultType === "CUSTOM_QUOTE_REQUIRED") {
    return "⚠️ CUSTOM QUOTE REQUIRED — Pending Photo Review";
  }
  return "⚠️ INVALID SCOPE — See warnings";
}

function buildEmailHtml(row: QuoteSheetRow): string {
  const isCustom = row.estimateResultType !== "ESTIMATE_RANGE";
  const estimateColor = isCustom ? "#d97706" : "#1d4ed8";
  const estimateText = formatEstimate(row);

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Turnover Quote Request</title>
</head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:600px;margin:24px auto;background:#fff;border-radius:16px;border:1px solid #e5e7eb;overflow:hidden;">

    <!-- Header -->
    <div style="background:#1e40af;padding:24px 28px;">
      <p style="margin:0;color:#bfdbfe;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;">Long Beach Turnover Crew</p>
      <h1 style="margin:6px 0 0;color:#fff;font-size:20px;font-weight:700;">New Quote Request Received</h1>
      <p style="margin:4px 0 0;color:#93c5fd;font-size:13px;">${row.submittedAt} · ID: ${row.requestId}</p>
    </div>

    <!-- Estimate Banner -->
    <div style="padding:20px 28px;background:${isCustom ? "#fffbeb" : "#eff6ff"};border-bottom:1px solid ${isCustom ? "#fde68a" : "#bfdbfe"};">
      <p style="margin:0 0 4px;font-size:11px;color:#6b7280;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;">Estimate Result</p>
      <p style="margin:0;font-size:18px;font-weight:700;color:${estimateColor};">${estimateText}</p>
      ${isCustom && row.customReasons ? `
      <ul style="margin:10px 0 0;padding-left:18px;">
        ${row.customReasons.split(" | ").map((r: string) => `<li style="font-size:13px;color:#92400e;margin-bottom:4px;">${r}</li>`).join("")}
      </ul>` : ""}
      ${row.warnings ? `
      <div style="margin-top:12px;padding:10px 14px;background:#fef3c7;border-radius:8px;border-left:3px solid #f59e0b;">
        <p style="margin:0;font-size:12px;color:#92400e;font-weight:600;">⚠️ Warnings</p>
        <p style="margin:4px 0 0;font-size:12px;color:#92400e;">${row.warnings}</p>
      </div>` : ""}
    </div>

    <div style="padding:24px 28px;">

      <!-- Customer -->
      <table style="width:100%;margin-bottom:24px;border-collapse:collapse;">
        <tr><td colspan="2" style="padding:0 0 8px;font-size:13px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.05em;border-bottom:2px solid #e5e7eb;">Customer</td></tr>
        ${tableRow("Name", row.customerName)}
        ${tableRow("Phone", row.customerPhone)}
        ${tableRow("Email", row.customerEmail || "Not provided")}
        ${tableRow("ZIP Code", row.zipCode || "Not provided")}
        ${tableRow("Preferred Contact", row.preferredContact.toUpperCase())}
      </table>

      <!-- Property & Scope -->
      <table style="width:100%;margin-bottom:24px;border-collapse:collapse;">
        <tr><td colspan="2" style="padding:0 0 8px;font-size:13px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.05em;border-bottom:2px solid #e5e7eb;">Property & Scope</td></tr>
        ${tableRow("Unit Size", row.unitSize)}
        ${tableRow("Bathrooms", row.bathrooms)}
        ${tableRow("Unit Empty", row.unitEmpty)}
        ${tableRow("Utilities On", row.utilitiesOn)}
        ${tableRow("Service Core", row.serviceCore)}
        ${tableRow("Cleaning Add-ons", row.cleaningAddons || "None")}
        ${tableRow("Junk Volume", row.junkVolume || "N/A")}
      </table>

      <!-- Logistics -->
      <table style="width:100%;margin-bottom:24px;border-collapse:collapse;">
        <tr><td colspan="2" style="padding:0 0 8px;font-size:13px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.05em;border-bottom:2px solid #e5e7eb;">Logistics & Access</td></tr>
        ${tableRow("Floor Level", row.floorLevel)}
        ${tableRow("Access Method", row.accessMethod)}
        ${tableRow("Parking", row.parking)}
        ${tableRow("Timeline", row.timeline)}
      </table>

      <!-- Notes -->
      ${row.notes ? `
      <div style="margin-bottom:24px;padding:14px;background:#f9fafb;border-radius:10px;border:1px solid #e5e7eb;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.05em;">Customer Notes</p>
        <p style="margin:0;font-size:13px;color:#4b5563;line-height:1.6;">${row.notes}</p>
      </div>` : ""}

      <!-- Photos reminder -->
      <div style="padding:14px;background:#f0fdf4;border-radius:10px;border:1px solid #bbf7d0;">
        <p style="margin:0;font-size:13px;color:#166534;">
          📸 <strong>Photos submitted:</strong> ${row.photoCount === "0" ? "None yet — customer will text photos to (562) 826-3512" : `${row.photoCount} photo(s) attached`}
        </p>
      </div>

    </div>

    <!-- Footer -->
    <div style="background:#f9fafb;padding:16px 28px;border-top:1px solid #e5e7eb;text-align:center;">
      <p style="margin:0;font-size:12px;color:#9ca3af;">Long Beach Turnover Crew · ${OPERATOR_PHONE}</p>
      <p style="margin:4px 0 0;font-size:11px;color:#d1d5db;">This is an automated notification. Do not reply to this email.</p>
    </div>

  </div>
</body>
</html>`;
}

function tableRow(label: string, value: string): string {
  return `<tr>
    <td style="padding:8px 0;font-size:12px;color:#6b7280;font-weight:600;width:140px;vertical-align:top;">${label}</td>
    <td style="padding:8px 0;font-size:13px;color:#111827;vertical-align:top;">${value}</td>
  </tr>`;
}

function buildSubject(row: QuoteSheetRow): string {
  const estimateTag =
    row.estimateResultType === "ESTIMATE_RANGE"
      ? `$${row.estimateLow}–$${row.estimateHigh}`
      : "CUSTOM QUOTE";
  return `New Turnover Request — ${row.unitSize} · ${row.serviceCore} · ${estimateTag}`;
}

export async function sendOperatorNotification(
  row: QuoteSheetRow,
  photoAttachments: Array<{ filename: string; content: Buffer; contentType: string }>
): Promise<void> {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.warn("[gmail] Missing GMAIL_USER or GMAIL_APP_PASSWORD — skipping email.");
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const attachments = photoAttachments.map((p) => ({
    filename: p.filename,
    content: p.content,
    contentType: p.contentType,
  }));

  await transporter.sendMail({
    from: `"LB Turnover Crew" <${process.env.GMAIL_USER}>`,
    to: process.env.OPERATOR_EMAIL ?? process.env.GMAIL_USER,
    subject: buildSubject(row),
    html: buildEmailHtml(row),
    attachments,
  });
}

export async function sendCustomerConfirmation(
  customerEmail: string,
  customerName: string,
  requestId: string
): Promise<void> {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD || !customerEmail) return;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  await transporter.sendMail({
    from: `"Long Beach Turnover Crew" <${process.env.GMAIL_USER}>`,
    to: customerEmail,
    subject: "Your Turnover Quote Request Was Received",
    html: `
      <div style="font-family:sans-serif;max-width:500px;margin:0 auto;padding:24px;">
        <h2 style="color:#1e40af;">Quote Request Received</h2>
        <p>Hi ${customerName},</p>
        <p>We received your turnover planner submission (ID: <strong>${requestId}</strong>).</p>
        <p>A coordinator will review your scope and photos, then send you a <strong>firm quote by SMS or email</strong>. Your service is not booked until you approve the quote and submit the deposit.</p>
        <p>If you haven't sent photos yet, please text them to <strong>${OPERATOR_PHONE}</strong>.</p>
        <p style="color:#6b7280;font-size:13px;margin-top:24px;">Long Beach Turnover Crew · ${OPERATOR_PHONE}</p>
      </div>
    `,
  });
}
