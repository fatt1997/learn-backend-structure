# learn-backend-structure

รีโปสำหรับเรียน **แก่น 8 ข้อของโครงสร้าง backend** (Node.js + Express + MySQL)
ทุกไฟล์มีหัวคอมเมนต์บอก **ดึง → ทำ → ส่งต่อ** และ **อะไรเป็นของแพ็กเกจไหน**

## ความคืบหน้า

| ขั้น | แก่น | ไฟล์ | สถานะ |
|---|---|---|---|
| 1 | Entry | `server.js`, `app.js` | ✅ เรียนแล้ว |
| 2 | Config | `.env`, `config/index.js` | ✅ เรียนแล้ว |
| 3 | Database | `shared/database/index.js` | ✅ เรียนแล้ว |
| 4 | Middleware | `shared/middlewares/` | ✅ เรียนแล้ว |
| 5 | Routing | `modules/items/items.routes.js` | ✅ เรียนแล้ว |
| 6 | Controller | `modules/items/items.controller.js` | ✅ เรียนแล้ว |
| 7 | Service | `modules/items/items.service.js` | ✅ เรียนแล้ว |
| 8 | Repository | `modules/items/items.repository.js` | ✅ เรียนแล้ว |

## แก่น 8 ข้อ: ดึง → ทำ → ส่งต่อ

| แก่น | ดึง | ทำ | ส่งต่อให้ |
|---|---|---|---|
| 1. Entry (server.js) | app, config, pool | ตรวจ DB แล้ว listen | — |
| 1. Entry (app.js) | express, routes, errorHandler | ประกอบแอปตามลำดับ | server.js |
| 2. Config | dotenv | อ่าน .env, ตรวจ, แปลงชนิด, จัดกลุ่ม | server, database, auth |
| 3. Database | mysql2, config.db | สร้าง pool ครั้งเดียว | repository, server.js |
| 4. Middleware | config / jsonwebtoken | ตรวจ/กรอง request, จับ error | app.js, routes |
| 5. Routing | express.Router, controller, middleware | จับคู่ URL + method → ฟังก์ชัน | app.js |
| 6. Controller | service | รับ req → เรียก service → ส่ง res | routes |
| 7. Service | repository | กฎของระบบ (404, ห้ามซ้ำ ฯลฯ) | controller |
| 8. Repository | pool | ส่ง SQL รับผล | service |

## แผนผัง: ใครดึงใคร

```
server.js
 ├→ app.js
 │   ├→ express (แพ็กเกจ)
 │   ├→ modules/items/items.routes.js
 │   │   ├→ shared/middlewares/validate.js
 │   │   └→ items.controller.js
 │   │       └→ items.service.js
 │   │           └→ items.repository.js
 │   │               └→ shared/database/index.js
 │   │                   ├→ mysql2 (แพ็กเกจ)
 │   │                   └→ config/index.js
 │   └→ shared/middlewares/errorHandler.js
 ├→ config/index.js
 │   └→ dotenv (แพ็กเกจ) → อ่าน .env
 └→ shared/database/index.js
```

**สายหลัก:** `server → app → routes → controller → service → repository → database`

**กฎ:** ดึงได้ทางเดียวจากบนลงล่าง และห้ามข้ามชั้น (เช่น controller ห้ามดึง pool)

## อะไรเป็นของใคร

| เจ้าของ | ตัวอย่าง |
|---|---|
| Node.js (มีมาให้) | `require`, `module.exports`, `process.env`, `process.exit` |
| express | `express()`, `express.json()`, `app.use`, `app.listen`, `express.Router`, `req`, `res`, `next` |
| dotenv | `require('dotenv').config()` |
| mysql2 | `createPool`, `pool.query`, `getConnection`, `release` |
| jsonwebtoken | `jwt.sign`, `jwt.verify` |
| MySQL | ข้อความ SQL: `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| ของคุณ | ไฟล์ทั้งหมด, ชื่อตัวแปร/ฟังก์ชัน, ค่าใน .env |

> `require('ชื่อ')` ไม่มี `./` → แพ็กเกจใน `node_modules/`
> `require('./...')` หรือ `require('../...')` → ไฟล์ของคุณ

## วิธีรัน

```bash
npm install                            # ติดตั้งแพ็กเกจตาม package.json
cp .env.example .env                   # แล้วแก้ค่าใน .env
mysql -u root -p < database/schema.sql # สร้าง DB + ตาราง items
npm run dev                            # รันแบบรีสตาร์ตเองเมื่อแก้ไฟล์
```

ลองเรียก:

```bash
curl http://localhost:3000/items
curl http://localhost:3000/items/1
curl -X POST http://localhost:3000/items -H "Content-Type: application/json" -d '{"name":"ของใหม่"}'
```

## อ่าน error ตอนเริ่ม

| Error | สาเหตุ |
|---|---|
| `Missing JWT_SECRET in .env` | ยังไม่ได้ใส่ JWT_SECRET |
| `ECONNREFUSED` | MySQL ยังไม่เปิด หรือ DB_HOST ผิด |
| `ER_ACCESS_DENIED_ERROR` | DB_USER หรือ DB_PASSWORD ผิด |
| `ER_BAD_DB_ERROR` | ยังไม่ได้สร้าง DB ตาม DB_NAME (รัน schema.sql) |
