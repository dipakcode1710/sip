const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
  {
    menu: { type: mongoose.Schema.Types.ObjectId, ref: 'Menu', required: true },
    title: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true, min: 0 },
    paymentMethod: { type: String, enum: ['dummy-online', 'cod'], default: 'dummy-online' },
    paymentStatus: { type: String, enum: ['pending', 'paid'], default: 'paid' },
    orderStatus: {
      type: String,
      enum: ['Preparing', 'Out for delivery', 'Delivered'],
      default: 'Preparing'
    },
    deliveryAddress: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);
