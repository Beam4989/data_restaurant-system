require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Menu = require('../models/Menu');
const Table = require('../models/Table');
const Staff = require('../models/Staff');
const Order = require('../models/Order');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant_db';

const menuData = [
  { name: 'ลาบหมู', emoji: '🥗', price: 60, category: 'อาหาร', available: true, description: 'ลาบหมูสดรสจัด ปรุงด้วยเครื่องเทศอีสานแท้' },
  { name: 'ลาบเป็ด', emoji: '🦆', price: 70, category: 'อาหาร', available: true, description: 'ลาบเป็ดรสแซ่บ ผสมสมุนไพรหอม' },
  { name: 'ก้อยปลา', emoji: '🐟', price: 70, category: 'อาหาร', available: true, description: 'ก้อยปลาช่อนสดจากบ่อ' },
  { name: 'ก้อยกุ้ง', emoji: '🦐', price: 80, category: 'อาหาร', available: true, description: 'ก้อยกุ้งแม่น้ำสด รสเปรี้ยวเผ็ด' },
  { name: 'ต้มแซ่บซี่โครง', emoji: '🍲', price: 85, category: 'อาหาร', available: true, description: 'ต้มแซ่บซี่โครงหมูอ่อน รสเข้มข้น' },
  { name: 'ต้มแซ่บเนื้อ', emoji: '🍖', price: 95, category: 'อาหาร', available: true, description: 'ต้มแซ่บเนื้อวัว ใส่เครื่องสมุนไพร' },
  { name: 'แจ่วฮ้อน', emoji: '🫕', price: 90, category: 'อาหาร', available: true, description: 'แจ่วฮ้อนหม้อไฟอีสาน ผักสดหลากหลาย' },
  { name: 'หมูย่าง', emoji: '🥩', price: 75, category: 'อาหาร', available: true, description: 'หมูย่างไฟอ่อน หนังกรอบ เนื้อนุ่ม' },
  { name: 'ไก่ย่าง', emoji: '🍗', price: 80, category: 'อาหาร', available: true, description: 'ไก่ย่างหมักสมุนไพร ทานคู่ข้าวเหนียว' },
  { name: 'ไข่ดาว', emoji: '🍳', price: 25, category: 'เครื่องเคียง', available: false, description: 'ไข่ดาวน้ำมันน้อย' },
  { name: 'ข้าวเหนียว', emoji: '🍚', price: 15, category: 'เครื่องเคียง', available: true, description: 'ข้าวเหนียวนึ่งหอม' },
  { name: 'ข้าวสวย', emoji: '🍙', price: 15, category: 'เครื่องเคียง', available: true, description: 'ข้าวสวยร้อน' },
  { name: 'ผักดอง', emoji: '🥒', price: 20, category: 'เครื่องเคียง', available: true, description: 'ผักดองอีสานรสอร่อย' },
  { name: 'น้ำเปล่า', emoji: '💧', price: 10, category: 'เครื่องดื่ม', available: true, description: 'น้ำดื่มสะอาด' },
  { name: 'น้ำอัดลม', emoji: '🥤', price: 20, category: 'เครื่องดื่ม', available: true, description: 'โค้ก เป๊ปซี่ สไปรท์' },
  { name: 'น้ำชาเย็น', emoji: '🍵', price: 25, category: 'เครื่องดื่ม', available: true, description: 'ชาไทยใส่นม' },
  { name: 'เบียร์ช้าง', emoji: '🍺', price: 60, category: 'เครื่องดื่ม', available: true, description: 'เบียร์ช้างเย็นเย็น' },
  { name: 'เบียร์สิงห์', emoji: '🍺', price: 65, category: 'เครื่องดื่ม', available: true, description: 'เบียร์สิงห์เย็น' },
  { name: 'ไวน์ข้าว', emoji: '🍶', price: 80, category: 'เครื่องดื่ม', available: true, description: 'ไวน์ข้าวอีสานพื้นบ้าน' },
  { name: 'ข้าวเหนียวมะม่วง', emoji: '🥭', price: 45, category: 'ของหวาน', available: true, description: 'ข้าวเหนียวมะม่วงน้ำกะทิ' },
];

const tableData = Array.from({ length: 10 }, (_, i) => ({
  tableNumber: i + 1,
  status: [1, 3, 5, 8].includes(i + 1) ? 'occupied' : 'empty',
  seats: i < 4 ? 2 : i < 8 ? 4 : 6,
}));

const staffData = [
  { name: 'นายสมชาย ใจดี', role: 'owner', phone: '081-000-0001', pin: '0000' },
  { name: 'นางสาวมาลี รักงาน', role: 'front', phone: '081-000-0002', pin: '1111' },
  { name: 'นายวิชัย แข็งแรง', role: 'front', phone: '081-000-0003', pin: '2222' },
  { name: 'นายสมศักดิ์ ฝีมือดี', role: 'kitchen', phone: '081-000-0004', pin: '3333' },
  { name: 'นางสาวนิตยา ชำนาญ', role: 'kitchen', phone: '081-000-0005', pin: '4444' },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await Menu.deleteMany({});
    await Table.deleteMany({});
    await Staff.deleteMany({});
    await Order.deleteMany({});
    console.log('Cleared existing data');

    const menus = await Menu.insertMany(menuData);
    console.log('Menus inserted:', menus.length);

    await Table.insertMany(tableData);
    console.log('Tables inserted:', tableData.length);

    await Staff.insertMany(staffData);
    console.log('Staff inserted:', staffData.length);

    const labHmu = menus.find(m => m.name === 'ลาบหมู');
    const tomSaeb = menus.find(m => m.name === 'ต้มแซ่บซี่โครง');
    const khaoNiao = menus.find(m => m.name === 'ข้าวเหนียว');
    const bia = menus.find(m => m.name === 'เบียร์ช้าง');
    const namSod = menus.find(m => m.name === 'น้ำอัดลม');
    const jaeHon = menus.find(m => m.name === 'แจ่วฮ้อน');
    const koyPla = menus.find(m => m.name === 'ก้อยปลา');
    const muYang = menus.find(m => m.name === 'หมูย่าง');

    const now = Date.now();
    const activeOrders = [
      { tableId: 1, status: 'cooking', total: 210, createdAt: new Date(now - 12*60000),
        items: [{ menuId: labHmu._id, name: labHmu.name, emoji: labHmu.emoji, price: 60, qty: 2 },
                { menuId: khaoNiao._id, name: khaoNiao.name, emoji: khaoNiao.emoji, price: 15, qty: 2 },
                { menuId: bia._id, name: bia.name, emoji: bia.emoji, price: 60, qty: 1 }] },
      { tableId: 3, status: 'done', total: 290, createdAt: new Date(now - 25*60000),
        items: [{ menuId: jaeHon._id, name: jaeHon.name, emoji: jaeHon.emoji, price: 90, qty: 1 },
                { menuId: muYang._id, name: muYang.name, emoji: muYang.emoji, price: 75, qty: 1 },
                { menuId: bia._id, name: bia.name, emoji: bia.emoji, price: 60, qty: 2 }] },
      { tableId: 5, status: 'pending', total: 175, note: 'ไม่เผ็ด', createdAt: new Date(now - 3*60000),
        items: [{ menuId: tomSaeb._id, name: tomSaeb.name, emoji: tomSaeb.emoji, price: 85, qty: 1 },
                { menuId: koyPla._id, name: koyPla.name, emoji: koyPla.emoji, price: 70, qty: 1 },
                { menuId: namSod._id, name: namSod.name, emoji: namSod.emoji, price: 20, qty: 1 }] },
      { tableId: 8, status: 'cooking', total: 335, createdAt: new Date(now - 18*60000),
        items: [{ menuId: labHmu._id, name: labHmu.name, emoji: labHmu.emoji, price: 60, qty: 1 },
                { menuId: jaeHon._id, name: jaeHon.name, emoji: jaeHon.emoji, price: 90, qty: 1 },
                { menuId: khaoNiao._id, name: khaoNiao.name, emoji: khaoNiao.emoji, price: 15, qty: 3 },
                { menuId: bia._id, name: bia.name, emoji: bia.emoji, price: 60, qty: 2 }] },
    ];

    const totals = [120,180,240,290,360,420,150,200,270,330,160,220,310,280,400,190,260,340,170,230];
    const histOrders = Array.from({ length: 20 }, (_, i) => ({
      tableId: (i % 10) + 1,
      status: 'paid',
      paidAt: new Date(now - (i+1)*45*60000),
      createdAt: new Date(now - (i+1)*50*60000),
      total: totals[i],
      items: [
        { menuId: labHmu._id, name: labHmu.name, emoji: labHmu.emoji, price: 60, qty: (i%2)+1 },
        { menuId: khaoNiao._id, name: khaoNiao.name, emoji: khaoNiao.emoji, price: 15, qty: (i%3)+1 },
      ]
    }));

    const allOrders = await Order.insertMany([...activeOrders, ...histOrders]);
    console.log('Orders inserted:', allOrders.length);

    console.log('\nSeed completed! Run: npm start');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
