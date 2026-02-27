const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validateMiddleware');
const { protect, authorize } = require('../middleware/authMiddleware');
const { pendingVendors, approveVendor, blockVendor, listUsers } = require('../controllers/adminController');

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/vendors/pending', pendingVendors);
router.patch('/vendors/:id/approve', approveVendor);
router.patch('/vendors/:id/block', [body('blocked').isBoolean()], validate, blockVendor);
router.get('/users', listUsers);

module.exports = router;
