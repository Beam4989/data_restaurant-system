require('dotenv').config();
const mongoose = require('mongoose');
const Menu  = require('./models/Menu');
const Table = require('./models/Table');
const Order = require('./models/Order');
const Staff = require('./models/Staff');
const Stock = require('./models/Stock');

const URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant_db';

async function seed() {
  await mongoose.connect(URI);
  console.log('✅ Connected');

  await Promise.all([Menu.deleteMany({}), Table.deleteMany({}), Order.deleteMany({}), Staff.deleteMany({}), Stock.deleteMany({})]);
  console.log('🗑️  Cleared');

  // MENUS
  const menus = await Menu.insertMany([
    { name:'ลาบหมู',          price:60,  category:'อาหาร',       emoji:'🥗', available:true  },
    { name:'ลาบเป็ด',         price:70,  category:'อาหาร',       emoji:'🦆', available:true  },
    { name:'ลาบวัว',          price:75,  category:'อาหาร',       emoji:'🐄', available:true  },
    { name:'ก้อยปลา',         price:70,  category:'อาหาร',       emoji:'🐟', available:true  },
    { name:'ต้มแซ่บซี่โครง',  price:80,  category:'อาหาร',       emoji:'🍲', available:true  },
    { name:'แจ่วฮ้อน',        price:90,  category:'อาหาร',       emoji:'🫕', available:true  },
    { name:'หมูย่าง',         price:75,  category:'อาหาร',       emoji:'🥩', available:true  },
    { name:'ไส้กรอกอีสาน',    price:65,  category:'อาหาร',       emoji:'🌭', available:true  },
    { name:'ป๋าฮ้า',          price:55,  category:'อาหาร',       emoji:'🫙', available:true  },
    { name:'ไข่ดาว',          price:25,  category:'อาหาร',       emoji:'🍳', available:false },
    { name:'ข้าวเหนียว',       price:15,  category:'เครื่องเคียง', emoji:'🍚', available:true  },
    { name:'ข้าวสวย',         price:15,  category:'เครื่องเคียง', emoji:'🍚', available:true  },
    { name:'ผักสด',           price:20,  category:'เครื่องเคียง', emoji:'🥬', available:true  },
    { name:'น้ำเปล่า',        price:10,  category:'เครื่องดื่ม',  emoji:'💧', available:true  },
    { name:'น้ำอัดลม',        price:20,  category:'เครื่องดื่ม',  emoji:'🥤', available:true  },
    { name:'เบียร์ช้าง',      price:60,  category:'เครื่องดื่ม',  emoji:'🍺', available:true  },
    { name:'เบียร์สิงห์',     price:65,  category:'เครื่องดื่ม',  emoji:'🍺', available:true  },
    { name:'น้ำผลไม้ปั่น',    price:35,  category:'เครื่องดื่ม',  emoji:'🧃', available:true  },
    { name:'ชาเย็น',          price:25,  category:'เครื่องดื่ม',  emoji:'🧋', available:true  },
    { name:'ข้าวเหนียวมะม่วง', price:55, category:'ของหวาน',     emoji:'🥭', available:true  },
  ]);
  console.log('✅ menus:', menus.length);

  // TABLES
  await Table.insertMany([
    { number:1,  status:'occupied', seats:2 },
    { number:2,  status:'empty',    seats:2 },
    { number:3,  status:'occupied', seats:4 },
    { number:4,  status:'empty',    seats:4 },
    { number:5,  status:'occupied', seats:4 },
    { number:6,  status:'empty',    seats:4 },
    { number:7,  status:'empty',    seats:4 },
    { number:8,  status:'occupied', seats:6 },
    { number:9,  status:'empty',    seats:6 },
    { number:10, status:'empty',    seats:6 },
  ]);
  console.log('✅ tables: 10');

  // STAFF
  await Staff.insertMany([
    { name:'สมชาย วงศ์ทอง', role:'owner',   phone:'081-000-0000', active:true },
    { name:'มาลี หน้าร้าน', role:'front',   phone:'081-111-1111', active:true },
    { name:'วิชัย หน้าร้าน',role:'front',   phone:'082-222-2222', active:true },
    { name:'สมหญิง ครัว',   role:'kitchen', phone:'083-333-3333', active:true },
    { name:'อนุชา ครัว',    role:'kitchen', phone:'084-444-4444', active:true },
  ]);
  console.log('✅ staff: 5');

  // STOCK
  await Stock.insertMany([
    { name:'หมูสับ',      emoji:'🥩', qty:5.0,  unit:'กก.',      minQty:2   },
    { name:'ปลาช่อน',     emoji:'🐟', qty:3.0,  unit:'กก.',      minQty:2   },
    { name:'เป็ด',        emoji:'🦆', qty:2.0,  unit:'ตัว',      minQty:1   },
    { name:'ซี่โครงหมู',  emoji:'🍖', qty:4.0,  unit:'กก.',      minQty:2   },
    { name:'ไส้กรอก',     emoji:'🌭', qty:50,   unit:'ชิ้น',     minQty:20  },
    { name:'ข้าวเหนียว',  emoji:'🍚', qty:15.0, unit:'กก.',      minQty:5   },
    { name:'ผักชี',       emoji:'🌿', qty:1.0,  unit:'กก.',      minQty:0.5 },
    { name:'ต้นหอม',      emoji:'🧅', qty:0.8,  unit:'กก.',      minQty:0.5 },
    { name:'มะนาว',       emoji:'🍋', qty:3.0,  unit:'กก.',      minQty:1   },
    { name:'น้ำปลา',      emoji:'🫙', qty:4,    unit:'ขวด',      minQty:2   },
    { name:'พริกป่น',     emoji:'🌶️', qty:2.0,  unit:'กก.',      minQty:0.5 },
    { name:'น้ำดื่ม',     emoji:'💧', qty:3,    unit:'ลัง',      minQty:2   },
    { name:'เบียร์ช้าง', emoji:'🍺', qty:24,   unit:'ขวด',      minQty:12  },
    { name:'เบียร์สิงห์',emoji:'🍺', qty:12,   unit:'ขวด',      minQty:12  },
    { name:'น้ำอัดลม',    emoji:'🥤', qty:30,   unit:'กระป๋อง',  minQty:12  },
  ]);
  console.log('✅ stock: 15');

  // ORDERS (ใช้ tableNumber ตาม model ใหม่)
  const m = name => menus.find(x => x.name === name);
  const ago = min => new Date(Date.now() - min * 60000);

  await Order.insertMany([
    {
      tableNumber: 1, status:'cooking', total:270, note:'',
      createdAt: ago(18), updatedAt: ago(15),
      items:[
        { menuId:m('ลาบหมู')._id,     name:'ลาบหมู',     price:60, qty:2 },
        { menuId:m('ข้าวเหนียว')._id, name:'ข้าวเหนียว', price:15, qty:2 },
        { menuId:m('เบียร์ช้าง')._id, name:'เบียร์ช้าง', price:60, qty:2 },
      ],
    },
    {
      tableNumber: 3, status:'done', total:135, note:'ไม่เผ็ด',
      createdAt: ago(35), updatedAt: ago(10),
      items:[
        { menuId:m('ต้มแซ่บซี่โครง')._id, name:'ต้มแซ่บซี่โครง', price:80, qty:1 },
        { menuId:m('น้ำอัดลม')._id,        name:'น้ำอัดลม',       price:20, qty:2 },
        { menuId:m('ข้าวเหนียว')._id,      name:'ข้าวเหนียว',     price:15, qty:1 },
      ],
    },
    {
      tableNumber: 5, status:'pending', total:380, note:'',
      createdAt: ago(5), updatedAt: ago(5),
      items:[
        { menuId:m('แจ่วฮ้อน')._id,   name:'แจ่วฮ้อน',   price:90, qty:1 },
        { menuId:m('หมูย่าง')._id,    name:'หมูย่าง',    price:75, qty:1 },
        { menuId:m('เบียร์สิงห์')._id,name:'เบียร์สิงห์',price:65, qty:3 },
        { menuId:m('ผักสด')._id,      name:'ผักสด',      price:20, qty:1 },
      ],
    },
    {
      tableNumber: 8, status:'cooking', total:475, note:'เพิ่มผัก',
      createdAt: ago(22), updatedAt: ago(18),
      items:[
        { menuId:m('ลาบเป็ด')._id,    name:'ลาบเป็ด',    price:70, qty:2 },
        { menuId:m('ก้อยปลา')._id,    name:'ก้อยปลา',    price:70, qty:1 },
        { menuId:m('ข้าวเหนียว')._id, name:'ข้าวเหนียว', price:15, qty:3 },
        { menuId:m('เบียร์ช้าง')._id, name:'เบียร์ช้าง', price:60, qty:4 },
      ],
    },
    {
      tableNumber: 2, status:'paid', total:75, note:'',
      createdAt: ago(95), updatedAt: ago(60),
      items:[
        { menuId:m('ป๋าฮ้า')._id,   name:'ป๋าฮ้า',   price:55, qty:1 },
        { menuId:m('น้ำเปล่า')._id, name:'น้ำเปล่า', price:10, qty:2 },
      ],
    },
    {
      tableNumber: 4, status:'paid', total:210, note:'',
      createdAt: ago(130), updatedAt: ago(90),
      items:[
        { menuId:m('ไส้กรอกอีสาน')._id, name:'ไส้กรอกอีสาน', price:65, qty:2 },
        { menuId:m('ข้าวสวย')._id,       name:'ข้าวสวย',       price:15, qty:2 },
        { menuId:m('ชาเย็น')._id,        name:'ชาเย็น',        price:25, qty:2 },
      ],
    },
    {
      tableNumber: 6, status:'paid', total:235, note:'ไม่ใส่ผักชี',
      createdAt: ago(70), updatedAt: ago(40),
      items:[
        { menuId:m('ข้าวเหนียวมะม่วง')._id, name:'ข้าวเหนียวมะม่วง', price:55, qty:2 },
        { menuId:m('ชาเย็น')._id,            name:'ชาเย็น',            price:25, qty:2 },
        { menuId:m('ลาบวัว')._id,            name:'ลาบวัว',            price:75, qty:1 },
      ],
    },
  ]);
  console.log('✅ orders: 7');

  console.log('\n🎉 Seed complete! พร้อมใช้งาน');
  process.exit(0);
}

seed().catch(err => { console.error('❌', err); process.exit(1); });
