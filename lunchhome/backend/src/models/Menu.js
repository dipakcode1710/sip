const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema(
  {
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    price: { type: Number, required: true, min: 0 },
    isAvailable: { type: Boolean, default: true }
  },
  { timestamps: true }
);

menuSchema.index({ vendor: 1, date: 1, title: 1 }, { unique: true });

module.exports = mongoose.model('Menu', menuSchema);
