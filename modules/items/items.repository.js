/**
 * แก่นที่ 8 — Repository (คุยกับ DB อย่างเดียว)
 * ชื่ออื่นที่ใช้ได้: models/item.js, items.dao.js, items.model.js
 *
 * ดึง:     pool (shared/database)
 * ทำ:      ส่ง SQL → รับผล → คืนข้อมูลแบบ JS ธรรมดา
 * ส่งต่อ:  ฟังก์ชัน findAll/findById/findByName/insert → service
 *
 * ของใคร:  require, module.exports → Node.js
 *          pool.query                → mysql2
 *          ข้อความ SQL (SELECT, INSERT) → MySQL
 *
 * ⚠ ใช้ ? แทนการต่อ string เสมอ (กัน SQL injection)
 * ⚠ ไม่มีกฎธุรกิจที่นี่ แค่ "ขอ/เก็บ" ข้อมูล
 */

const pool = require('../../shared/database'); // ← shared/database/index.js

async function findAll() {
  const [rows] = await pool.query('SELECT * FROM items ORDER BY id'); // ยืมสาย → ส่ง SQL → คืนสาย
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query('SELECT * FROM items WHERE id = ?', [id]); // ? ถูกแทนด้วย id อย่างปลอดภัย
  return rows[0] || null; // ไม่เจอ → null (ให้ service ตัดสินใจเองว่าจะทำอะไร)
}

async function findByName(name) {
  const [rows] = await pool.query('SELECT * FROM items WHERE name = ?', [name]);
  return rows[0] || null;
}

async function insert(name) {
  const [result] = await pool.query('INSERT INTO items (name) VALUES (?)', [name]);
  return { id: result.insertId, name }; // insertId = id ที่ MySQL สร้างให้
}

module.exports = { findAll, findById, findByName, insert }; // → items.service.js
