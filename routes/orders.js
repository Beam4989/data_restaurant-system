const express = require('express');
const router  = express.Router();
const Order   = require('../models/Order');
const Table   = require('../models/Table');

// GET weekly sales summary (ต้องอยู่ก่อน /:id)
router.get('/weekly', async (req, res) => {
  try {
    const result = [];
    for (let d = 6; d >= 0; d--) {
      const from = new Date(); from.setDate(from.getDate() - d); from.setHours(0,0,0,0);
      const to   = new Date(from); to.setHours(23,59,59,999);
      const orders = await Order.find({ createdAt: { $gte: from, $lte: to }, status: 'paid' });
      const total  = orders.reduce((s, o) => s + o.total, 0);
      const days   = ['อา','จ','อ','พ','พฤ','ศ','ส'];
      result.push({ date: from.toLocaleDateString('th-TH', { day:'numeric', month:'short' }), day: days[from.getDay()], total, count: orders.length });
    }
    res.json({ success: true, data: result });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// GET all orders
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.table)  filter.tableNumber = Number(req.query.table);
    const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(300);
    res.json({ success: true, data: orders });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

// POST create order
router.post('/', async (req, res) => {
  try {
    const { tableNumber, items, note, total } = req.body;
    if (!tableNumber || !items || items.length === 0)
      return res.status(400).json({ success: false, message: 'ข้อมูลไม่ครบ' });
    const calcTotal = total || items.reduce((s, i) => s + i.price * i.qty, 0);
    const order = new Order({ tableNumber, items, note: note||'', total: calcTotal });
    await order.save();
    await Table.findOneAndUpdate({ number: tableNumber }, { status: 'occupied' });
    res.status(201).json({ success: true, data: order });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// PUT update order
router.put('/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!order) return res.status(404).json({ success: false, message: 'ไม่พบออเดอร์' });
    if (['paid', 'cancelled'].includes(req.body.status)) {
      const active = await Order.findOne({ tableNumber: order.tableNumber, status: { $nin: ['paid','cancelled'] } });
      if (!active) await Table.findOneAndUpdate({ number: order.tableNumber }, { status: 'empty' });
    }
    res.json({ success: true, data: order });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// DELETE order
router.delete('/:id', async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'ลบออเดอร์สำเร็จ' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;
