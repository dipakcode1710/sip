const express = require('express');
const validate = require('../middleware/validateMiddleware');
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  placeOrderRules,
  placeOrder,
  myOrders,
  vendorOrders,
  updateOrderStatusRules,
  updateOrderStatus,
  allOrders
} = require('../controllers/orderController');

const router = express.Router();

router.post('/', protect, authorize('user'), placeOrderRules, validate, placeOrder);
router.get('/my', protect, authorize('user'), myOrders);
router.get('/vendor', protect, authorize('vendor'), vendorOrders);
router.patch('/vendor/:id/status', protect, authorize('vendor'), updateOrderStatusRules, validate, updateOrderStatus);
router.get('/admin/all', protect, authorize('admin'), allOrders);

module.exports = router;
