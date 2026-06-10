const express = require("express");
const path = require("path");

const router = express.Router();

/* ============================================================
   GET /register
============================================================ */

router.get("/", (req, res) => {
  res.sendFile(
    path.join(__dirname, "..", "modules", "register", "views", "register.html")
  );
});

module.exports = router;