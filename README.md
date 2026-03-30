# 🍜 ระบบร้านอาหาร - Restaurant Management System

ระบบจัดการร้านอาหารครบวงจร Node.js + Express + MongoDB

## โครงสร้างไฟล์

```
restaurant-system/
├── server.js              # Entry point - Express server
├── package.json
├── .env.example           # ตัวอย่างไฟล์ config
├── models/
│   ├── Menu.js            # โมเดลเมนูอาหาร
│   ├── Table.js           # โมเดลโต๊ะ
│   ├── Order.js           # โมเดลออเดอร์
│   └── Staff.js           # โมเดลพนักงาน
├── routes/
│   ├── menu.js            # API เมนู
│   ├── orders.js          # API ออเดอร์
│   ├── tables.js          # API โต๊ะ
│   └── staff.js           # API พนักงาน
├── seed/
│   └── seed.js            # ข้อมูลตัวอย่าง MongoDB
└── public/
    └── index.html         # Frontend หน้าเว็บ
```

## วิธีติดตั้งและรันระบบ

### 1. ติดตั้ง Node.js
ดาวน์โหลดจาก https://nodejs.org (แนะนำ v18+)

### 2. ติดตั้ง MongoDB
- **Windows/Mac:** ดาวน์โหลดจาก https://www.mongodb.com/try/download/community
- **หรือใช้ MongoDB Atlas (ฟรี):** https://www.mongodb.com/atlas

### 3. Clone & ติดตั้ง dependencies
```bash
cd restaurant-system
npm install
```

### 4. ตั้งค่า Environment
```bash
cp .env.example .env
# แก้ไขไฟล์ .env ตามต้องการ
```

**ไฟล์ .env:**
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/restaurant_db
```

### 5. เพิ่มข้อมูลตัวอย่าง (Seed)
```bash
npm run seed
```

### 6. รันระบบ
```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

### 7. เปิดเบราว์เซอร์
```
http://localhost:3000
```

---

## API Endpoints

### Menus
| Method | Endpoint | คำอธิบาย |
|--------|----------|----------|
| GET | /api/menus | ดูเมนูทั้งหมด |
| GET | /api/menus/:id | ดูเมนูรายการ |
| POST | /api/menus | เพิ่มเมนู |
| PUT | /api/menus/:id | แก้ไขเมนู |
| DELETE | /api/menus/:id | ลบเมนู |

### Orders
| Method | Endpoint | คำอธิบาย |
|--------|----------|----------|
| GET | /api/orders | ดูออเดอร์ทั้งหมด |
| GET | /api/orders?status=pending | กรองตามสถานะ |
| GET | /api/orders/table/:id | ดูออเดอร์รายโต๊ะ |
| POST | /api/orders | สร้างออเดอร์ |
| PATCH | /api/orders/:id/status | อัปเดตสถานะ |
| GET | /api/orders/report/summary | รายงานสรุป |

### Tables
| Method | Endpoint | คำอธิบาย |
|--------|----------|----------|
| GET | /api/tables | ดูโต๊ะทั้งหมด |
| PATCH | /api/tables/:id/status | อัปเดตสถานะโต๊ะ |

### Staff
| Method | Endpoint | คำอธิบาย |
|--------|----------|----------|
| GET | /api/staff | ดูพนักงานทั้งหมด |
| POST | /api/staff | เพิ่มพนักงาน |
| DELETE | /api/staff/:id | ลบพนักงาน |

---

## ผู้ใช้งานในระบบ

| บทบาท | หน้าที่ |
|-------|---------|
| 👑 เจ้าของร้าน | Dashboard, จัดการเมนู, ดูออเดอร์, จัดการพนักงาน, รายงาน |
| 🛎️ พนักงานหน้าร้าน | จัดการโต๊ะ, ดูออเดอร์, ชำระเงิน |
| 👨‍🍳 พนักงานครัว | รับออเดอร์, อัปเดตสถานะ, ดูสต๊อก |
| 😊 ลูกค้า | สั่งอาหาร, ติดตามออเดอร์, ดูประวัติ |

---

## ข้อมูลตัวอย่างที่ Seed

- **เมนู:** 20 รายการ (อาหาร, เครื่องเคียง, เครื่องดื่ม, ของหวาน)
- **โต๊ะ:** 10 โต๊ะ (T1-T10, บางโต๊ะ occupied พร้อม demo orders)
- **พนักงาน:** 5 คน (เจ้าของ 1, หน้าร้าน 2, ครัว 2)
- **ออเดอร์:** 24 รายการ (active 4 + historical 20)
