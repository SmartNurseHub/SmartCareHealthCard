require("dotenv").config();

const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

/* ======================================================
   Config
====================================================== */

const googleConfig = require("./config/google");

/* ======================================================
   Routes
====================================================== */

const webhookRoute = require("./routes/webhook");
const registerRoute = require("./routes/register");
const dashboardRoute = require("./routes/dashboard");
/* ======================================================
   Middleware
====================================================== */

app.use(cors());

app.use(
  bodyParser.json({
    limit: "20mb",
  })
);

app.use(
  bodyParser.urlencoded({
    extended: true,
    limit: "20mb",
  })
);

app.use(express.json({
  verify: (req, res, buf) => {
    req.rawBody = buf.toString();
  }
}));

/* ======================================================
   Static Files
====================================================== */

app.use(express.static(path.join(__dirname, "public")));

/* ======================================================
   Modules Static
====================================================== */

app.use(
  "/modules",
  express.static(path.join(__dirname, "modules"))
);

/* ======================================================
   Home Page
====================================================== */

app.get("/", (req, res) => {
  res.sendFile(
    path.join(__dirname, "views", "index.html")
  );
});

/* ======================================================
   Health Check
====================================================== */

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    application: "Health Card Smart Care",
    version: "1.0.0",
    serverTime: new Date().toISOString(),
    status: "RUNNING",
  });
});

/* ======================================================
   LINE Webhook
====================================================== */

app.use("/webhook", webhookRoute);

/* ======================================================
   Register Module
====================================================== */

app.use("/register", registerRoute);

/*
POST

/api/register

*/

app.use("/api/register", registerRoute);

/* ======================================================
   404
====================================================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

/* ======================================================
   Error Handler
====================================================== */

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message:
      err.message ||
      "Internal Server Error",
  });
});


app.use("/dashboard", dashboardRoute);

/* ======================================================
   Start Server
====================================================== */

const PORT = process.env.PORT || 4000;

app.listen(PORT, async () => {
  console.log("========================================");
  console.log("Health Card Smart Care");
  console.log("Server Started Successfully");
  console.log(
    `URL : http://localhost:${PORT}`
  );
  console.log("========================================");

  await googleConfig.testConnection();
});