import { google } from "googleapis";

const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID!;
const SHEET_NAME = "Quote Requests";

export interface QuoteSheetRow {
  requestId: string;
  submittedAt: string;
  status: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  preferredContact: string;
  zipCode: string;
  unitSize: string;
  bathrooms: string;
  unitEmpty: string;
  utilitiesOn: string;
  serviceCore: string;
  cleaningAddons: string;
  junkVolume: string;
  floorLevel: string;
  accessMethod: string;
  parking: string;
  timeline: string;
  estimateResultType: string;
  estimateLow: string;
  estimateHigh: string;
  customReasons: string;
  warnings: string;
  notes: string;
  photoCount: string;
}

export const SHEET_HEADERS = [
  "Request ID",
  "Submitted At",
  "Status",
  "Customer Name",
  "Customer Phone",
  "Customer Email",
  "Preferred Contact",
  "ZIP Code",
  "Unit Size",
  "Bathrooms",
  "Unit Empty",
  "Utilities On",
  "Service Core",
  "Cleaning Add-ons",
  "Junk Volume",
  "Floor Level",
  "Access Method",
  "Parking",
  "Timeline",
  "Estimate Result",
  "Estimate Low ($)",
  "Estimate High ($)",
  "Custom Quote Reasons",
  "Warnings",
  "Notes",
  "Photo Count",
];

function getAuth() {
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  return new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: privateKey,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
}

async function ensureHeaders(sheets: ReturnType<typeof google.sheets>) {
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAME}!A1:Z1`,
  });
  const firstRow = res.data.values?.[0];
  if (!firstRow || firstRow.length === 0) {
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A1`,
      valueInputOption: "RAW",
      requestBody: { values: [SHEET_HEADERS] },
    });
  }
}

export async function appendQuoteRequest(row: QuoteSheetRow): Promise<void> {
  if (!process.env.GOOGLE_SHEET_ID || !process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
    console.warn("[google-sheets] Missing env vars — skipping sheet write.");
    return;
  }

  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  await ensureHeaders(sheets);

  const values = [
    row.requestId,
    row.submittedAt,
    row.status,
    row.customerName,
    row.customerPhone,
    row.customerEmail,
    row.preferredContact,
    row.zipCode,
    row.unitSize,
    row.bathrooms,
    row.unitEmpty,
    row.utilitiesOn,
    row.serviceCore,
    row.cleaningAddons,
    row.junkVolume,
    row.floorLevel,
    row.accessMethod,
    row.parking,
    row.timeline,
    row.estimateResultType,
    row.estimateLow,
    row.estimateHigh,
    row.customReasons,
    row.warnings,
    row.notes,
    row.photoCount,
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAME}!A:Z`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [values] },
  });
}
