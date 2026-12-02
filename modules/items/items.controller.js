/**
 * แก่นที่ 6 — Controller (ทำแค่เรื่อง HTTP)
 * ชื่ออื่นที่ใช้ได้: controllers/itemController.js
 *
 * ดึง:     service
 * ทำ:      หยิบของจาก req (params, body) → เรียก service → ส่ง res กลับ (status + JSON)
 * ส่งต่อ:  ฟังก์ชัน getAll/getById/create → routes
 *
 * ของใคร:  require, module.exports → Node.js
 *          req, res, next, res.status, res.json → express
 *
 * ⚠ ไม่มี SQL และไม่มีกฎธุรกิจที่นี่ (กฎอยู่ใน service, SQL อยู่ใน repository)
 */

const service = require('./items.service'); // ← modules/items/items.service.js

async function getAll(req, res, next) {
  try {
    const items = await service.listItems(); // → service
    res.json(items); // ส่งกลับ 200 + JSON
  } catch (err) {
    next(err); // โยนไปให้ errorHandler
  }
}

async function getById(req, res, next) {
  try {
    const item = await service.getItem(Number(req.params.id)); // req.params.id เป็น string ต้องแปลง
    res.json(item);
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const item = await service.createItem(req.body.name); // หยิบเฉพาะที่ต้องใช้จาก body
    res.status(201).json(item); // 201 = สร้างสำเร็จ
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getById, create }; // → items.routes.js
