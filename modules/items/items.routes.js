/**
 * แก่นที่ 5 — Routing (จับคู่ URL + method → ฟังก์ชัน)
 * ชื่ออื่นที่ใช้ได้: routes/items.js, items.router.js
 *
 * ดึง:     express.Router, controller, middleware (validate)
 * ทำ:      บอกว่า "GET /items ไปหาใคร" "POST /items ต้องผ่านอะไรก่อน"
 * ส่งต่อ:  router → app.js (เสียบที่ '/items')
 *
 * ของใคร:  require, module.exports → Node.js
 *          express.Router, router.get/post → express
 *
 * URL จริง = path ใน app.js ('/items') + path ที่นี่ ('/' หรือ '/:id')
 */

const express = require('express'); // ← node_modules/express
const controller = require('./items.controller'); // ← modules/items/items.controller.js
const { requireFields } = require('../../shared/middlewares/validate'); // ← shared/middlewares/validate.js

const router = express.Router();

router.get('/', controller.getAll); // GET  /items      → ดึงทั้งหมด
router.get('/:id', controller.getById); // GET  /items/5    → ดึงตัวเดียว
router.post('/', requireFields('name'), controller.create); // POST /items → ตรวจก่อน แล้วค่อยสร้าง

module.exports = router; // → app.js
