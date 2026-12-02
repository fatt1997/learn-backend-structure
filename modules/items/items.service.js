/**
 * แก่นที่ 7 — Service (กฎของระบบ / business logic)
 * ชื่ออื่นที่ใช้ได้: services/itemService.js, items.usecase.js
 *
 * ดึง:     repository
 * ทำ:      ตัดสินใจตามกฎ เช่น "หาไม่เจอ = 404", "ชื่อห้ามซ้ำ", "ตัดช่องว่างก่อนบันทึก"
 * ส่งต่อ:  ฟังก์ชัน listItems/getItem/createItem → controller
 *
 * ของใคร:  require, module.exports, Error → Node.js / JavaScript
 *
 * ⚠ ไม่รู้จัก req / res (ไม่ใช่เรื่อง HTTP) และไม่เขียน SQL เอง
 */

const repository = require('./items.repository'); // ← modules/items/items.repository.js

function httpError(status, message) {
  const err = new Error(message);
  err.status = status; // errorHandler จะอ่าน status นี้
  return err;
}

async function listItems() {
  return repository.findAll(); // → repository
}

async function getItem(id) {
  const item = await repository.findById(id);
  if (!item) throw httpError(404, 'Item not found'); // กฎ: ไม่เจอ = 404
  return item;
}

async function createItem(name) {
  const cleanName = name.trim(); // กฎ: ตัดช่องว่างหัวท้าย

  const existing = await repository.findByName(cleanName);
  if (existing) throw httpError(409, 'Item name already exists'); // กฎ: ชื่อห้ามซ้ำ

  return repository.insert(cleanName);
}

module.exports = { listItems, getItem, createItem }; // → items.controller.js
