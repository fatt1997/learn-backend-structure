/**
 * แก่นที่ 4 — Middleware (ตรวจข้อมูลที่ส่งมา)
 *
 * ดึง:     — (ไม่ดึงไฟล์อื่น)
 * ทำ:      ตรวจว่า req.body มีฟิลด์ที่ต้องการครบ ถ้าไม่ครบตอบ 400 เลย ไม่ส่งต่อ
 * ส่งต่อ:  requireFields → routes (ใส่ไว้หน้า controller)
 *
 * ของใคร:  module.exports → Node.js
 *          (req, res, next), next() → express
 */

function requireFields(...fields) {
  // คืนค่าเป็น middleware ที่จำรายชื่อฟิลด์ไว้
  return (req, res, next) => {
    const missing = fields.filter((f) => req.body[f] === undefined || req.body[f] === '');

    if (missing.length > 0) {
      return res.status(400).json({ message: `Missing: ${missing.join(', ')}` }); // หยุดตรงนี้
    }

    next(); // ผ่าน → ส่งต่อให้ตัวถัดไป (controller)
  };
}

module.exports = { requireFields }; // → items.routes.js
