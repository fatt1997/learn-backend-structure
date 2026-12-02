/**
 * แก่นที่ 3 — Database (ต่อสาย + เตรียม pool)
 * ชื่ออื่นที่ใช้ได้: db.js, config/database.js, src/db/pool.js
 *
 * ดึง:     mysql2 (เครื่องมือ), config.db (ค่าที่ใช้ต่อ DB)
 * ทำ:      สร้าง pool "ครั้งเดียว" (Node จำผล require ไว้ ทุกไฟล์ได้ pool ตัวเดียวกัน)
 * ส่งต่อ:  pool → repository (ใช้งานจริง), server.js (ตรวจตอนเริ่ม)
 *
 * ของใคร:  require, module.exports → Node.js
 *          createPool + ชื่อ key (host, user, password, database, connectionLimit) → mysql2
 *
 * ⚠ ห้าม controller / service ดึง pool ไปใช้เอง (ข้ามชั้น)
 */

const mysql = require('mysql2/promise'); // ← node_modules/mysql2 (แบบ promise ใช้ await ได้)
const config = require('../../config'); // ← config/index.js

const pool = mysql.createPool({
  host: config.db.host, // ← config.db ← .env ส่วนที่ 2
  user: config.db.user,
  password: config.db.password,
  database: config.db.name, // ⚠ config ใช้ชื่อ name แต่ mysql2 ต้องการชื่อ database
  connectionLimit: 10, // สายสูงสุด 10 เส้น เกินนี้ต่อคิวรอ
});

module.exports = pool; // → repository, server.js
