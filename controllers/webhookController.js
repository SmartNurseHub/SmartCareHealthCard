/**
 * ============================================================
 * Health Card Smart Care
 * controllers/webhookController.js (STABLE FIXED)
 * ============================================================
 */

const lineService = require("../services/lineService");
const sheetService = require("../services/sheetService");
const registerController = require("./registerController");
const userStateService = require("../services/userStateService");

/* ============================================================
   Main Event
============================================================ */

async function handleEvent(event) {
  try {
    if (!event) return;

    console.log("======================================");
    console.log("EVENT :", event.type);
    console.log(JSON.stringify(event, null, 2));
    console.log("======================================");

    switch (event.type) {
      case "follow":
        return await handleFollow(event);

      case "unfollow":
        return await handleUnfollow(event);

      case "message":
        return await handleMessage(event);

      case "postback":
        return await handlePostback(event);

      default:
        return;
    }

  } catch (error) {
    console.error("handleEvent error:", error);
  }
}

/* ============================================================
   FOLLOW
============================================================ */

async function handleFollow(event) {
  try {
    const userId = event.source.userId;

    let profile = null;
    try {
      profile = await lineService.getProfile(userId);
    } catch (e) {}

    await sheetService.saveFollowLog({
      datetime: new Date().toISOString(),
      userId,
      displayName: profile?.displayName || "-",
      event: "follow",
    });

    const registerUrl =
      `${process.env.BASE_URL}/register?uid=${encodeURIComponent(userId)}`;

    return lineService.replyMessage(event.replyToken, {
      type: "text",
      text:
        "👋 ยินดีต้อนรับเข้าสู่ Health Card Smart Care\n" +
        "กรุณาพิมพ์ 'ลงทะเบียน' เพื่อเริ่มใช้งาน",
    });

  } catch (error) {
    console.error(error);
  }
}

/* ============================================================
   UNFOLLOW
============================================================ */

async function handleUnfollow(event) {
  try {
    await sheetService.saveFollowLog({
      datetime: new Date().toISOString(),
      userId: event.source.userId,
      displayName: "-",
      event: "unfollow",
    });

    console.log("UNFOLLOW :", event.source.userId);

  } catch (error) {
    console.error(error);
  }
}

/* ============================================================
   MESSAGE
============================================================ */

async function handleMessage(event, lineService) {

  const userId = event.source.userId;

  if (!event.message?.text) return;

  const text = event.message.text;

  // save chat
  await sheetService.saveChatLog({
    userId,
    message: text,
    type: "text",
    timestamp: new Date().toISOString()
  });

  const state = userStateService.getState(userId);

  if (state?.step) {
    return registerController.handleRegister(event);
  }

  const patient = await sheetService.getPatientByUserId(userId);

  if (!patient) {

    if (text === "ลงทะเบียน") {
      return registerController.startRegister(event);
    }

    return registerController.showRegisterMenu(event);
  }
}
/* ============================================================
   POSTBACK
============================================================ */

async function handlePostback(event) {
  try {
    return lineService.replyText(
      event.replyToken,
      "ได้รับข้อมูลเรียบร้อยแล้ว"
    );
  } catch (error) {
    console.error(error);
  }
}

module.exports = {
  handleEvent,
};