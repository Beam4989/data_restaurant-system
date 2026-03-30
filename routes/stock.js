const express = require('express');
const router  = express.Router();
const Stock   = require('../models/Stock');

// GET all stock
router.get('/', async (req, res) => {
  try {
    const stocks = await Stock.find().sort({ name: 1 });
    res.json({ success: true, data: stocks });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update stock qty
router.put('/:id', async (req, res) => {
  try {
    const item = await Stock.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!item) return res.status(404).json({ success: false, message: 'ไม่พบรายการ' });
    res.json({ success: true, data: item });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

module.exports = router;
