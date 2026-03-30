const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  menuId: { type: mongoose.Schema.Types.ObjectId, ref: 'Menu' },
  name:   { type: String, required: true },
  price:  { type: Number, required: true },
  qty:    { type: Number, required: true, min: 1 },
}, { _id: false });

const orderSchema = new mongoose.Schema({
  tableNumber: { type: Number, required: true },
  items:  [orderItemSchema],
  status: { type: String, enum: ['pending','cooking','done','paid','cancelled'], default: 'pending' },
  total:  { type: Number, required: true },
  note:   { type: String, default: '' },
  paidAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
