const User = require('../models/User');

const pendingVendors = async (req, res) => {
  const vendors = await User.find({ role: 'vendor', isApproved: false }).select('-password');
  res.json(vendors);
};

const approveVendor = async (req, res) => {
  const vendor = await User.findOne({ _id: req.params.id, role: 'vendor' });
  if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

  vendor.isApproved = true;
  await vendor.save();
  res.json({ message: 'Vendor approved', vendor });
};

const blockVendor = async (req, res) => {
  const vendor = await User.findOne({ _id: req.params.id, role: 'vendor' });
  if (!vendor) return res.status(404).json({ message: 'Vendor not found' });

  vendor.isBlocked = req.body.blocked;
  await vendor.save();
  res.json({ message: `Vendor ${vendor.isBlocked ? 'blocked' : 'unblocked'}`, vendor });
};

const listUsers = async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
};

module.exports = { pendingVendors, approveVendor, blockVendor, listUsers };
