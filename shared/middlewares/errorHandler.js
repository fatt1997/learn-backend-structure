/**
 * แก่นที่ 4 — Middleware (ตัวจับ error กลาง)
 *
 * ดึง:     config (ดูว่าอยู่โหมดไหน)
 * ทำ:      รับ error ที่ถูกโยนมาจากทุกชั้น แล้วตอบกลับเป็น JSON รูปแบบเดียวกัน
 * ส่งต่อ:  errorHandler → app.js (ใส่ไว้ท้ายสุด)
 *
 * ของใคร:  require, module.exports → Node.js
 *          (err, req, res, next), res.status, res.json → express
 *
 * ⚠ Express รู้ว่าเป็นตัวจับ error ก็เพราะมี 4 พารามิเตอร์ (ต้องมี next แม้ไม่ใช้)
 */

const config = require('../../config'); // ← config/index.js

function errorHandler(err, req, res, next) {
  const status = err.status || 500; // ถ้าไม่ได้ระบุ ถือว่า server ผิดเอง

  if (config.debug) console.error(err); // โหมด debug: พิมพ์รายละเอียดเต็ม

  res.status(status).json({
    message: err.message || 'Internal Server Error',
  });
}

module.exports = errorHandler; // → app.js
