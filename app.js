/**
 * แก่นที่ 1 — Entry (จัดร้าน)
 * ชื่ออื่นที่ใช้ได้: src/app.js
 *
 * ดึง:     express, routes ของแต่ละฟีเจอร์, errorHandler
 * ทำ:      สร้าง app → ใส่ middleware กลาง → เสียบ routes → ใส่ errorHandler ท้ายสุด
 * ส่งต่อ:  app → server.js (และไฟล์เทสต์)
 *
 * ของใคร:  require, module.exports → Node.js
 *          express(), express.json(), app.use → express
 *
 * ⚠ ลำดับห้ามสลับ: json → routes → errorHandler
 */

const express = require('express'); // ← node_modules/express
const itemRoutes = require('./modules/items/items.routes'); // ← modules/items/items.routes.js
const errorHandler = require('./shared/middlewares/errorHandler'); // ← shared/middlewares/errorHandler.js

const app = express();

app.use(express.json()); // 1) แปลง body ที่เป็น JSON ให้อ่านได้ (ต้องมาก่อน routes)
app.use('/items', itemRoutes); // 2) เสียบฟีเจอร์ items (ฟีเจอร์ใหม่ = เพิ่ม 1 บรรทัด)
app.use(errorHandler); // 3) ตัวจับ error ต้องอยู่ท้ายสุดเสมอ

module.exports = app; // → server.js (ไม่ listen ที่นี่ เทสต์จะได้ใช้ app ได้)
