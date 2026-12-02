/**
 * แก่นที่ 4 — Middleware (ตรวจ token / login)
 *
 * ดึง:     jsonwebtoken (เครื่องมือ JWT), config.jwt (กุญแจลับจาก .env ส่วนที่ 3)
 * ทำ:      อ่าน token จาก header → ตรวจด้วย secret → ถ้าผ่านใส่ข้อมูลผู้ใช้ไว้ใน req.user
 * ส่งต่อ:  requireAuth → routes (ใส่หน้า route ที่ต้อง login)
 *
 * ของใคร:  require, module.exports → Node.js
 *          jwt.verify                → jsonwebtoken
 *          req.headers, next()       → express
 */

const jwt = require('jsonwebtoken'); // ← node_modules/jsonwebtoken
const config = require('../../config'); // ← config/index.js

function requireAuth(req, res, next) {
  const header = req.headers.authorization || ''; // รูปแบบ: "Bearer <token>"
  const token = header.replace('Bearer ', '');

  try {
    req.user = jwt.verify(token, config.jwt.secret); // ← secret จาก .env ส่วนที่ 3
    next(); // ผ่าน → ส่งต่อ
  } catch {
    res.status(401).json({ message: 'Unauthorized' }); // ไม่ผ่าน → หยุด
  }
}

module.exports = { requireAuth }; // → routes ที่ต้อง login
