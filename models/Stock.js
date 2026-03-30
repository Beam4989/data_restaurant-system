const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
  name:   { type: String, required: true },
  emoji:  { type: String, default: '📦' },
  qty:    { type: Number, default: 0 },
  unit:   { type: String, default: 'กก.' },
  minQty: { type: Number, default: 1 },
}, { timestamps: true });

module.exports = mongoose.model('Stock', stockSchema);
