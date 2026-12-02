-- สร้างฐานข้อมูลและตารางสำหรับฝึก
-- รันใน MySQL:  mysql -u root -p < database/schema.sql

CREATE DATABASE IF NOT EXISTS learn_backend;
USE learn_backend;

CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO items (name) VALUES ('ตัวอย่างที่ 1'), ('ตัวอย่างที่ 2');
