const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
  name: { type: String, required: true },
  emoji: { type: String, default: '🍽️' },
  price: { type: Number, required: true },
  category: { type: String, enum: ['อาหาร', 'เครื่องเคียง', 'เครื่องดื่ม', 'ของหวาน'], default: 'อาหาร' },
  available: { type: Boolean, default: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Menu', menuSchema);
