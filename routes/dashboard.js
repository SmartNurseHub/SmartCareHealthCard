const express = require("express");
const router = express.Router();
const sheetService = require("../services/sheetService");

/* =========================
   Dashboard Page
========================= */
router.get("/", (req, res) => {
  res.sendFile(require("path").join(__dirname, "../views/dashboard.html"));
});

/* =========================
   API: Get Patients
========================= */
router.get("/patients", async (req, res) => {
  try {
    const rows = await sheetService.getRows("PATIENT_MASTER");

    const data = rows.map(r => ({
      cid: r[0],
      name: r[1],
      phone: r[2],
      userId: r[3],
      date: r[4]
    }));

    res.json({ success: true, data });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;