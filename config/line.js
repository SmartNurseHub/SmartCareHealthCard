/**
 * ============================================================
 * Health Card Smart Care
 * LINE Messaging API Configuration
 * ============================================================
 */

const line = require("@line/bot-sdk");

/**
 * ------------------------------------------------------------
 * Validate Environment Variables
 * ------------------------------------------------------------
 */

if (!process.env.LINE_CHANNEL_ACCESS_TOKEN) {
  console.warn(
    "[LINE] WARNING : LINE_CHANNEL_ACCESS_TOKEN is not configured."
  );
}

if (!process.env.LINE_CHANNEL_SECRET) {
  console.warn(
    "[LINE] WARNING : LINE_CHANNEL_SECRET is not configured."
  );
}

/**
 * ------------------------------------------------------------
 * LINE Config
 * ------------------------------------------------------------
 */

const config = {
  channelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN || "",
  channelSecret: process.env.LINE_CHANNEL_SECRET || ""
};

/**
 * ------------------------------------------------------------
 * LINE Client
 * ------------------------------------------------------------
 */

const client = new line.messagingApi.MessagingApiClient({
  channelAccessToken: config.channelAccessToken
});

/**
 * ------------------------------------------------------------
 * Middleware
 * ------------------------------------------------------------
 */

const middleware = line.middleware(config);

/**
 * ------------------------------------------------------------
 * Export
 * ------------------------------------------------------------
 */

module.exports = {
  line,
  config,
  client,
  middleware
};