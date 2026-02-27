const { body } = require('express-validator');
const Menu = require('../models/Menu');
const Order = require('../models/Order');

const placeOrderRules = [
  body('items').isArray({ min: 1 }).withMessage('At least one item required'),
  body('deliveryAddress').notEmpty().withMessage('Delivery address required')
];

const placeOrder = async (req, res) => {
  const { items, deliveryAddress, paymentMethod = 'dummy-online' } = req.body;

  const menus = await Menu.find({ _id: { $in: items.map((i) => i.menuId) }, isAvailable: true });
  if (menus.length !== items.length) {
    return res.status(400).json({ message: 'Some menu items unavailable' });
  }

  const vendors = new Set(menus.map((m) => String(m.vendor)));
  if (vendors.size > 1) {
    return res.status(400).json({ message: 'Order items must belong to a single vendor' });
  }

  const orderItems = items.map((item) => {
    const menu = menus.find((m) => String(m._id) === item.menuId);
    return {
      menu: menu._id,
      title: menu.title,
      quantity: item.quantity,
      unitPrice: menu.price
    };
  });

  const totalAmount = orderItems.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);

  const order = await Order.create({
    user: req.user._id,
    vendor: menus[0].vendor,
    items: orderItems,
    totalAmount,
    paymentMethod,
    paymentStatus: paymentMethod === 'dummy-online' ? 'paid' : 'pending',
    deliveryAddress
  });

  return res.status(201).json(order);
};

const myOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('vendor', 'name').sort({ createdAt: -1 });
  res.json(orders);
};

const vendorOrders = async (req, res) => {
  const orders = await Order.find({ vendor: req.user._id }).populate('user', 'name phone').sort({ createdAt: -1 });
  res.json(orders);
};

const updateOrderStatusRules = [
  body('orderStatus').isIn(['Preparing', 'Out for delivery', 'Delivered']).withMessage('Invalid status')
];

const updateOrderStatus = async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, vendor: req.user._id });
  if (!order) return res.status(404).json({ message: 'Order not found' });

  order.orderStatus = req.body.orderStatus;
  await order.save();

  return res.json(order);
};

const allOrders = async (req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email')
    .populate('vendor', 'name email')
    .sort({ createdAt: -1 });
  res.json(orders);
};

module.exports = {
  placeOrderRules,
  placeOrder,
  myOrders,
  vendorOrders,
  updateOrderStatusRules,
  updateOrderStatus,
  allOrders
};
