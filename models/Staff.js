const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, enum: ['owner', 'front', 'kitchen'], required: true },
  phone: { type: String, default: '' },
  pin: { type: String, default: '1234' },
  active: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Staff', staffSchema);
