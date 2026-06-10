/**
 * ============================================================
 * Register Controller - STABLE FIX
 * ============================================================
 */

const sheetService = require("../services/sheetService");
const userStateService = require("../services/userStateService");
const lineService = require("../services/lineService");

/* =========================
   Start Register
========================= */

async function startRegister(event) {
  const userId = event.source.userId;

  userStateService.setState(userId, {
    flow: "REGISTER",
    step: "CID",
  });

  return lineService.replyMessage(event.replyToken, {
    type: "text",
    text: "🧾 กรุณากรอก CID",
  });
}

/* =========================
   Handle Register Flow
========================= */

async function handleRegister(event) {

  if (!event.message?.text) return false;

  const userId = event.source.userId;
  const text = event.message.text.trim();

  const state = userStateService.getState(userId);
  if (!state) return false;

  // STEP 1
  if (state.step === "CID") {

    userStateService.setState(userId, {
      flow: "REGISTER",
      step: "NAME",
      cid: text,
    });

    return lineService.replyMessage(event.replyToken, {
      type: "text",
      text: "👤 กรุณากรอกชื่อ-สกุล",
    });
  }

  // STEP 2
  if (state.step === "NAME") {

    userStateService.setState(userId, {
      flow: "REGISTER",
      step: "PHONE",
      cid: state.cid,
      name: text,
    });

    return lineService.replyMessage(event.replyToken, {
      type: "text",
      text: "📞 กรุณากรอกเบอร์โทร",
    });
  }

  // STEP 3
  if (state.step === "PHONE") {

    const data = {
      cid: state.cid,
      name: state.name,
      phone: text,
      userId,
      registerDate: new Date().toISOString(),
    };

    const ok = await sheetService.addPatient(data);

    userStateService.clearState(userId);

    return lineService.replyMessage(event.replyToken, {
      type: "text",
      text: ok
        ? "✅ ลงทะเบียนสำเร็จ"
        : "❌ บันทึกไม่สำเร็จ",
    });
  }

  return false;
}

/* =========================
   Menu
========================= */

async function showRegisterMenu(event) {

  return lineService.replyMessage(event.replyToken, {

    type: "flex",
      altText: "เมนูลงทะเบียน",
      contents: {
        type: "bubble",
        size: "mega",

        hero: {
          type: "image",
          url: "https://drive.google.com/uc?export=view&id=1YNIgpnlAq1_CxpT40M2F7Sg1HsV3DnJ2",
          size: "full",
          aspectRatio: "20:13",
          aspectMode: "cover"
        },

      body: {
        type: "box",
        layout: "vertical",

        contents: [
          {
            type: "text",
            text: "Health Card Smart Care",
            weight: "bold",
            size: "xl",
            color: "#00838f",
            align: "center"
            },
          {
            type: "text",
            text: "มิตรไมตรีคลินิกเวชกรรม",
            weight: "bold",
            size: "md",
            color: "#ffa000",
            align: "center"
          },
          {
            type: "text",
            text: "สาขาสะพานสี่",
            weight: "bold",
            size: "md",
            color: "#ffa000",
            align: "center"
          },
          {
            type: "text",
            text: "กรุณาเริ่มต้นใช้งานระบบ",
            margin: "md",
            wrap: true,
            size: "sm",
            color: "#666666",
            align: "center"
          }
        ]
      },

      footer: {
        type: "box",
        layout: "vertical",

        contents: [
          {
            type: "button",

            style: "primary",

            action: {
              type: "message",
              label: "🧾 ลงทะเบียน",
              text: "ลงทะเบียน"
            }
          }
        ]
      }
    }
  });

}

module.exports = {
  startRegister,
  handleRegister,
  showRegisterMenu,
};