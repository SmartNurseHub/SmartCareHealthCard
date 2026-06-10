/**
 * ============================================================
 * Health Card Smart Care
 * config/google.js
 * รองรับทั้ง
 * 1. credentials/service-account.json
 * 2. .env
 * ============================================================
 */

const fs = require("fs");
const path = require("path");
const { google } = require("googleapis");

let credentials = null;

/* ============================================================
   Load Credentials
============================================================ */

const credentialPath = path.join(
  __dirname,
  "..",
  "credentials",
  "service-account.json"
);

if (fs.existsSync(credentialPath)) {
  console.log("Google Auth : service-account.json");

  credentials = require(credentialPath);
} else {
  console.log("Google Auth : .env");

  credentials = {
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    private_key: (process.env.GOOGLE_PRIVATE_KEY || "").replace(
      /\\n/g,
      "\n"
    ),
  };
}

/* ============================================================
   JWT
============================================================ */

const auth = new google.auth.JWT({
  email: credentials.client_email,
  key: credentials.private_key,
  scopes: [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/drive",
  ],
});

/* ============================================================
   Sheets
============================================================ */

const sheets = google.sheets({
  version: "v4",
  auth,
});

/* ============================================================
   Drive
============================================================ */

const drive = google.drive({
  version: "v3",
  auth,
});

/* ============================================================
   Spreadsheet Id
============================================================ */

const spreadsheetId =
  process.env.GOOGLE_SPREADSHEET_ID || "";

/* ============================================================
   Test
============================================================ */

async function testConnection() {
  try {
    await auth.authorize();

    console.log("==================================");
    console.log("Google Connected");
    console.log("Spreadsheet :", spreadsheetId);
    console.log("==================================");

    return true;
  } catch (error) {
    console.error(error);

    return false;
  }
}

/* ============================================================
   Export
============================================================ */

module.exports = {
  auth,
  sheets,
  drive,
  spreadsheetId,
  testConnection,
};