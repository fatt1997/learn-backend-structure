/**
 * แก่นที่ 2 — Config (ประตูเดียวของค่าตั้งค่า)
 * ชื่ออื่นที่ใช้ได้: config.js, config/env.js
 *
 * ดึง:     dotenv (อ่าน .env แล้วใส่ค่าลงใน process.env)
 * ทำ:      ตรวจค่าที่จำเป็น → แปลงชนิด (string → number/boolean) → จัดกลุ่ม
 * ส่งต่อ:  config → server.js, shared/database, shared/middlewares/auth.js
 *
 * ของใคร:  require, process.env, module.exports → Node.js
 *          dotenv.config()                     → dotenv
 *
 * ⚠ ค่าจาก .env เป็น string เสมอ ต้องแปลงที่นี่ที่เดียว
 */

require('dotenv').config(); // ← node_modules/dotenv อ่าน .env

if (!process.env.JWT_SECRET) {
  throw new Error('Missing JWT_SECRET in .env'); // ตรวจตั้งแต่เริ่ม ดีกว่าไปพังทีหลัง
}

module.exports = {
  // ส่วนที่ 1: Server
  port: Number(process.env.PORT) || 3000, // '3000' → 3000
  env: process.env.NODE_ENV || 'development',
  debug: process.env.DEBUG === 'true', // 'false' → false (ถ้าไม่แปลง 'false' จะถือเป็นจริง)

  // ส่วนที่ 2: Database
  db: {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
  },

  // ส่วนที่ 3: Secret
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  },
};
