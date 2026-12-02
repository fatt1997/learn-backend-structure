/**
 * แก่นที่ 1 — Entry (เปิดประตู)
 * ชื่ออื่นที่ใช้ได้: index.js, main.js, bin/www
 *
 * ดึง:     app (app.js), config (config/index.js), pool (shared/database/index.js)
 * ทำ:      ตรวจว่าต่อ DB ได้ แล้วสั่ง listen ที่ port
 * ส่งต่อ:  — (ไฟล์นี้เป็นจุดเริ่ม ไม่มีใครดึงไฟล์นี้)
 *
 * ของใคร:  require, process        → Node.js
 *          app.listen              → express
 *          pool.query              → mysql2
 *          'SELECT 1'              → MySQL
 */

const app = require('./app'); // ← app.js
const config = require('./config'); // ← config/index.js
const pool = require('./shared/database'); // ← shared/database/index.js

pool
  .query('SELECT 1') // ลองคำสั่งง่ายที่สุด เพื่อตรวจว่าต่อ DB ได้
  .then(() => {
    app.listen(config.port, () => {
      // ← port มาจาก config (.env ส่วนที่ 1)
      console.log(`Server running on port ${config.port}`);
    });
  })
  .catch((err) => {
    console.error('ต่อ DB ไม่ได้:', err.message); // ดู error แล้วเทียบกับตารางใน README
    process.exit(1); // ปิดแอป ไม่เปิด server ทั้งที่ DB พัง
  });
