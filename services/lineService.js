/**
 * ============================================================
 * Health Card Smart Care
 * services/lineService.js
 * ============================================================
 */

const axios = require("axios");

const CHANNEL_ACCESS_TOKEN =
  process.env.LINE_CHANNEL_ACCESS_TOKEN;

/* ============================================================
   LINE API Base
============================================================ */

const LINE_API = "https://api.line.me/v2/bot";

/* ============================================================
   Get Profile
============================================================ */

async function getProfile(userId) {
  try {
    const response = await axios.get(
      `${LINE_API}/profile/${userId}`,
      {
        headers: {
          Authorization: `Bearer ${CHANNEL_ACCESS_TOKEN}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("getProfile error:", error.response?.data || error.message);
    return null;
  }
}

/* ============================================================
   Reply Message (Flex / Text / etc.)
============================================================ */

async function replyMessage(replyToken, message) {
  try {
    const response = await axios.post(
      `${LINE_API}/message/reply`,
      {
        replyToken,
        messages: [message],
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${CHANNEL_ACCESS_TOKEN}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("replyMessage error:", error.response?.data || error.message);
    return null;
  }
}

/* ============================================================
   Reply Text Shortcut
============================================================ */

async function replyText(replyToken, text) {
  return replyMessage(replyToken, {
    type: "text",
    text: text,
  });
}

/* ============================================================
   Push Message (future use: broadcast / notify)
============================================================ */

async function pushMessage(userId, message) {
  try {
    const response = await axios.post(
      `${LINE_API}/message/push`,
      {
        to: userId,
        messages: [message],
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${CHANNEL_ACCESS_TOKEN}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("pushMessage error:", error.response?.data || error.message);
    return null;
  }
}

/* ============================================================
   Export
============================================================ */

module.exports = {
  getProfile,
  replyMessage,
  replyText,
  pushMessage,
};