function registerMenu() {
  return {
    type: "flex",
    altText: "ลงทะเบียนผู้ป่วย",
    contents: {
      type: "bubble",
      body: {
        type: "box",
        layout: "vertical",
        contents: [
          {
            type: "text",
            text: "🩺 Health Card Smart Care",
            weight: "bold",
            size: "lg"
          },
          {
            type: "text",
            text: "กรุณาเลือกเมนู",
            size: "sm",
            color: "#666666",
            margin: "md"
          }
        ]
      },
      footer: {
        type: "box",
        layout: "vertical",
        spacing: "sm",
        contents: [
          {
            type: "button",
            style: "primary",
            action: {
              type: "message",
              label: "📝 ลงทะเบียนผู้ป่วย",
              text: "ลงทะเบียน"
            }
          }
        ]
      }
    }
  };
}

module.exports = {
  registerMenu
};