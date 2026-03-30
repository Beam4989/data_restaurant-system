const express = require('express');
const router  = express.Router();
const Staff   = require('../models/Staff');

router.get('/', async (req, res) => {
  try {
    const staff = await Staff.find({ active: true }).sort({ name: 1 });
    res.json({ success: true, data: staff });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

router.post('/', async (req, res) => {
  try {
    const s = new Staff(req.body);
    await s.save();
    res.status(201).json({ success: true, data: s });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

// PUT แก้ไขพนักงาน
router.put('/:id', async (req, res) => {
  try {
    const s = await Staff.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!s) return res.status(404).json({ success: false, message: 'ไม่พบพนักงาน' });
    res.json({ success: true, data: s });
  } catch (err) { res.status(400).json({ success: false, message: err.message }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await Staff.findByIdAndUpdate(req.params.id, { active: false });
    res.json({ success: true, message: 'ลบพนักงานสำเร็จ' });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
});

module.exports = router;
