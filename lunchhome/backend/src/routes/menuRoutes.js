const express = require('express');
const validate = require('../middleware/validateMiddleware');
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  menuRules,
  createMenu,
  updateMenu,
  deleteMenu,
  listMenus,
  listVendorMenus,
  listVendors
} = require('../controllers/menuController');

const router = express.Router();

router.get('/', listMenus);
router.get('/vendors', listVendors);
router.get('/vendor/my', protect, authorize('vendor'), listVendorMenus);
router.post('/', protect, authorize('vendor'), menuRules, validate, createMenu);
router.put('/:id', protect, authorize('vendor'), updateMenu);
router.delete('/:id', protect, authorize('vendor'), deleteMenu);

module.exports = router;
