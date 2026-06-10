/**
 * ============================================================
 * Health Card Smart Care
 * modules/register/js/register.js
 * ============================================================
 */

const form = document.getElementById("registerForm");

form.addEventListener("submit", submitRegister);

/* ============================================================
   Submit Register
============================================================ */

async function submitRegister(event) {

    event.preventDefault();

    const cid = document
        .getElementById("cid")
        .value
        .trim();

    const name = document
        .getElementById("name")
        .value
        .trim();

    const phone = document
        .getElementById("phone")
        .value
        .trim();

    const userId = document
        .getElementById("userId")
        .value
        .trim();

    /* ===================================================== */

    if (cid.length !== 13) {

        alert("เลขบัตรประชาชนต้องมี 13 หลัก");

        return;

    }

    if (name === "") {

        alert("กรุณากรอกชื่อ");

        return;

    }

    if (phone === "") {

        alert("กรุณากรอกเบอร์โทรศัพท์");

        return;

    }

    if (userId === "") {

        alert("LINE UserId ไม่ถูกต้อง");

        return;

    }

    /* ===================================================== */

    const payload = {

        cid: cid,

        name: name,

        phone: phone,

        userId: userId

    };

    try {

        const response = await fetch("/api/register", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(payload)

        });

        const result = await response.json();

        if (result.success) {

            alert("ลงทะเบียนสำเร็จ");

            form.reset();

            document
                .getElementById("userId")
                .value = userId;

            document
                .getElementById("showUserId")
                .value = userId;

            return;

        }

        alert(result.message || "เกิดข้อผิดพลาด");

    } catch (error) {

        console.error(error);

        alert("ไม่สามารถเชื่อมต่อ Server");

    }

}