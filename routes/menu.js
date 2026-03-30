const express = require('express');
const router = express.Router();
const Menu = require('../models/Menu');

// GET all menus
router.get('/', async (req, res) => {
  try {
    const menus = await Menu.find().sort({ category: 1, name: 1 });
    res.json({ success: true, data: menus });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single menu
router.get('/:id', async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ success: false, message: 'ไม่พบเมนู' });
    res.json({ success: true, data: menu });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create menu
router.post('/', async (req, res) => {
  try {
    const menu = new Menu(req.body);
    await menu.save();
    res.status(201).json({ success: true, data: menu });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT update menu
router.put('/:id', async (req, res) => {
  try {
    const menu = await Menu.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!menu) return res.status(404).json({ success: false, message: 'ไม่พบเมนู' });
    res.json({ success: true, data: menu });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE menu
router.delete('/:id', async (req, res) => {
  try {
    const menu = await Menu.findByIdAndDelete(req.params.id);
    if (!menu) return res.status(404).json({ success: false, message: 'ไม่พบเมนู' });
    res.json({ success: true, message: 'ลบเมนูสำเร็จ' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
