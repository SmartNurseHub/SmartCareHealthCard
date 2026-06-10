/**
 * ============================================================
 * Health Card Smart Care
 * routes/webhook.js (PRODUCTION STABLE)
 * ============================================================
 */

const express = require("express");
const crypto = require("crypto");

const router = express.Router();
const webhookController = require("../controllers/webhookController");

const CHANNEL_SECRET = process.env.LINE_CHANNEL_SECRET;

/* ============================================================
   VERIFY SIGNATURE (ROBUST VERSION)
============================================================ */

function verifySignature(req) {
  try {
    const signature = req.headers["x-line-signature"];
    if (!signature) return false;

    /**
     * ⚠️ IMPORTANT:
     * LINE requires RAW BODY exactly as received
     */
    const body = req.rawBody
      ? req.rawBody
      : Buffer.from(JSON.stringify(req.body));

    const hash = crypto
      .createHmac("SHA256", CHANNEL_SECRET)
      .update(body)
      .digest("base64");

    return hash === signature;

  } catch (error) {
    console.error("Signature error:", error);
    return false;
  }
}

/* ============================================================
   WEBHOOK ENDPOINT
============================================================ */

router.post("/", async (req, res) => {
  try {
    /* -------------------------------
       1. Validate signature
    ------------------------------- */
    const isValid = verifySignature(req);

    if (!isValid) {
      console.log("❌ Invalid LINE signature");
      return res.status(401).send("Invalid signature");
    }

    /* -------------------------------
       2. MUST respond fast (LINE rule)
    ------------------------------- */
    res.sendStatus(200);

    /* -------------------------------
       3. Process events async
    ------------------------------- */
    const events = req.body?.events;

    if (!Array.isArray(events)) {
      console.log("No events");
      return;
    }

    for (const event of events) {
      try {
        // 🔥 IMPORTANT: pass client in controller
        await webhookController.handleEvent(event);
      } catch (err) {
        console.error("Event handling error:", err);
      }
    }

  } catch (error) {
    console.error("Webhook fatal error:", error);
    res.sendStatus(500);
  }
});

module.exports = router;