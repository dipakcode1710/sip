const { body } = require('express-validator');
const Menu = require('../models/Menu');
const Review = require('../models/Review');

const menuRules = [
  body('title').notEmpty().withMessage('Title required'),
  body('description').notEmpty().withMessage('Description required'),
  body('date').isISO8601().withMessage('Date should be ISO date'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be positive number')
];

const createMenu = async (req, res) => {
  const menu = await Menu.create({
    ...req.body,
    vendor: req.user._id
  });
  res.status(201).json(menu);
};

const updateMenu = async (req, res) => {
  const menu = await Menu.findOne({ _id: req.params.id, vendor: req.user._id });
  if (!menu) return res.status(404).json({ message: 'Menu not found' });

  Object.assign(menu, req.body);
  await menu.save();

  return res.json(menu);
};

const deleteMenu = async (req, res) => {
  const deleted = await Menu.findOneAndDelete({ _id: req.params.id, vendor: req.user._id });
  if (!deleted) return res.status(404).json({ message: 'Menu not found' });

  return res.json({ message: 'Menu deleted' });
};

const listMenus = async (req, res) => {
  const { date, location, q } = req.query;
  const filter = { isAvailable: true };

  if (date) filter.date = new Date(date);
  if (q) filter.title = { $regex: q, $options: 'i' };

  const menus = await Menu.find(filter)
    .populate('vendor', 'name address')
    .sort({ date: 1, createdAt: -1 });

  const filtered = location
    ? menus.filter((m) => m.vendor?.address?.toLowerCase().includes(location.toLowerCase()))
    : menus;

  res.json(filtered);
};

const listVendorMenus = async (req, res) => {
  const menus = await Menu.find({ vendor: req.user._id }).sort({ date: -1 });
  res.json(menus);
};

const listVendors = async (req, res) => {
  const data = await Menu.aggregate([
    { $match: { isAvailable: true } },
    {
      $group: {
        _id: '$vendor',
        minPrice: { $min: '$price' },
        maxPrice: { $max: '$price' },
        menuCount: { $sum: 1 }
      }
    }
  ]);

  const reviews = await Review.aggregate([
    { $group: { _id: '$vendor', avgRating: { $avg: '$rating' } } }
  ]);
  const reviewMap = new Map(reviews.map((r) => [String(r._id), Number(r.avgRating.toFixed(1))]));

  const populated = await Menu.populate(data, { path: '_id', select: 'name address' });

  res.json(
    populated.map((entry) => ({
      vendorId: entry._id?._id,
      name: entry._id?.name,
      address: entry._id?.address,
      minPrice: entry.minPrice,
      maxPrice: entry.maxPrice,
      menuCount: entry.menuCount,
      avgRating: reviewMap.get(String(entry._id?._id)) || 0
    }))
  );
};

module.exports = {
  menuRules,
  createMenu,
  updateMenu,
  deleteMenu,
  listMenus,
  listVendorMenus,
  listVendors
};
