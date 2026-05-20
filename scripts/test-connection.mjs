/**
 * Run with: node scripts/test-connection.mjs
 * Tests Google Sheets write + Gmail send.
 */
import { config } from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dir = dirname(fileURLToPath(import.meta.url));
config({ path: join(__dir, "../.env.local") });

const { google } = await import("googleapis");
import nodemailer from "nodemailer";

const SHEET_ID = process.env.GOOGLE_SHEET_ID;
const CLIENT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

console.log("\n🔑 Credentials loaded:");
console.log("  Sheet ID:", SHEET_ID ? "✓" : "✗ MISSING");
console.log("  Service account email:", CLIENT_EMAIL ? "✓ " + CLIENT_EMAIL : "✗ MISSING");
console.log("  Private key:", PRIVATE_KEY?.includes("BEGIN") ? "✓ Looks valid" : "✗ MISSING or malformed");

// ── Test Google Sheets ──────────────────────────────────────────────────────
console.log("\n📊 Testing Google Sheets connection...");
try {
  const auth = new google.auth.GoogleAuth({
    credentials: { client_email: CLIENT_EMAIL, private_key: PRIVATE_KEY },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });

  // Try to read the sheet title (lightweight check)
  const meta = await sheets.spreadsheets.get({ spreadsheetId: SHEET_ID });
  console.log("  ✅ Connected! Sheet title:", meta.data.properties?.title);

  // Write a test row
  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: "Quote Requests!A:Z",
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [["TEST-ROW", new Date().toLocaleString(), "Test Connection", "— delete this row —"]],
    },
  });
  console.log("  ✅ Test row written to sheet — check your Google Sheet to confirm, then delete it.");
} catch (err) {
  console.error("  ❌ Google Sheets error:", err.message);
  if (err.message.includes("403")) {
    console.error("     → Share the sheet with:", CLIENT_EMAIL, "(Editor access)");
  } else if (err.message.includes("404")) {
    console.error("     → Check GOOGLE_SHEET_ID is correct");
  } else if (err.message.includes("Sheets API")) {
    console.error("     → Enable Google Sheets API at console.cloud.google.com for project rideconnect-491621");
  }
}

// ── Test Gmail ──────────────────────────────────────────────────────────────
console.log("\n📧 Testing Gmail connection...");
try {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  });
  await transporter.verify();
  console.log("  ✅ Gmail SMTP connected as:", process.env.GMAIL_USER);
  console.log("     (Not sending a test email — SMTP credentials verified successfully)");
} catch (err) {
  console.error("  ❌ Gmail error:", err.message);
  if (err.message.includes("535") || err.message.includes("Username and Password")) {
    console.error("     → Check GMAIL_APP_PASSWORD — it must be a Gmail App Password, not your regular password");
    console.error("     → Requires 2-Step Verification ON at myaccount.google.com/security");
  }
}

console.log("\n✅ Test complete.\n");
