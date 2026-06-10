/**
 * ============================================================
 * Health Card Smart Care
 * services/sheetService.js (STABLE FIXED)
 * ============================================================
 */

const { sheets, spreadsheetId } = require("../config/google");

/* ============================================================
   1. GET ROWS
============================================================ */

async function getRows(sheetName) {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!A:ZZ`
    });

    return response.data.values || [];
  } catch (error) {
    console.error("getRows error:", error?.response?.data || error);
    return [];
  }
}

/* ============================================================
   2. APPEND ROW (SAFE VERSION)
============================================================ */

async function appendRow(sheetName, rowData) {
  try {
    const cleanRow = (Array.isArray(rowData) ? rowData : [])
      .map(v => (v === undefined || v === null ? "" : String(v)));

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${sheetName}!A:ZZ`,
      valueInputOption: "RAW",
      requestBody: {
        values: [cleanRow]
      }
    });

    return true;
  } catch (error) {
    console.error("appendRow error:", error?.response?.data || error);
    return false;
  }
}

/* ============================================================
   3. FIND BY COLUMN
============================================================ */

async function findByColumn(sheetName, columnIndex, keyword) {
  try {
    const rows = await getRows(sheetName);
    if (!rows.length) return null;

    return rows.find(r => r[columnIndex] === keyword) || null;

  } catch (error) {
    console.error(error);
    return null;
  }
}

/* ============================================================
   4. PATIENT FUNCTIONS
============================================================ */

async function findPatientByCID(cid) {
  return await findByColumn("PATIENT_MASTER", 0, cid);
}

async function findPatientByUserId(userId) {
  return await findByColumn("PATIENT_MASTER", 3, userId);
}

async function getPatientByUserId(userId) {
  const rows = await getRows("PATIENT_MASTER");

  if (!rows || rows.length <= 1) return null;

  const data = rows.slice(1);

  const found = data.find(r => r[3] === userId);

  if (!found) return null;

  return {
    cid: found[0] || "",
    name: found[1] || "",
    phone: found[2] || "",
    userId: found[3] || "",
    registerDate: found[4] || ""
  };
}

/* ============================================================
   5. ADD PATIENT
============================================================ */

async function addPatient(data) {
  const row = [
    data.cid || "",
    data.name || "",
    data.phone || "",
    data.userId || "",
    data.registerDate || ""
  ];

  return await appendRow("PATIENT_MASTER", row);
}

/* ============================================================
   6. FOLLOW LOG
============================================================ */

async function saveFollowLog(data) {
  const row = [
    data.datetime || new Date().toISOString(),
    data.userId || "",
    data.displayName || "-",
    data.event || "follow"
  ];

  return await appendRow("FOLLOW_LOG", row);
}

/* ============================================================
   7. CHAT LOG
============================================================ */

async function saveChatLog({ userId, message, type, timestamp }) {
  try {

    const row = [
      timestamp ?? new Date().toISOString(), // 🔥 ใช้ ?? แทน ||
      userId ?? "",
      type ?? "text",
      String(message ?? "")
    ];

    return await appendRow("CHAT_LOG", row);

  } catch (error) {
    console.error("saveChatLog error:", error?.response?.data || error);
    return false;
  }
}

/* ============================================================
   EXPORT (LAST ONLY)
============================================================ */

module.exports = {
  getRows,
  appendRow,
  findByColumn,
  findPatientByCID,
  findPatientByUserId,
  getPatientByUserId,
  addPatient,
  saveFollowLog,
  saveChatLog
};