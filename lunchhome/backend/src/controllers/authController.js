const { body } = require('express-validator');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const registerRules = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 chars'),
  body('role').optional().isIn(['user', 'vendor']).withMessage('Role can only be user/vendor')
];

const register = async (req, res) => {
  const { name, email, password, role = 'user', address, phone } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already in use' });

  const user = await User.create({
    name,
    email,
    password,
    role,
    address,
    phone,
    isApproved: role === 'vendor' ? false : true
  });

  return res.status(201).json({
    message: role === 'vendor' ? 'Vendor registered, waiting for admin approval' : 'Registration success',
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved
    }
  });
};

const loginRules = [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password required')
];

const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const match = await user.comparePassword(password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });

  if (user.role === 'vendor' && !user.isApproved) {
    return res.status(403).json({ message: 'Vendor account pending approval' });
  }

  if (user.isBlocked) {
    return res.status(403).json({ message: 'Account blocked by admin' });
  }

  const token = generateToken({ id: user._id, role: user.role });

  return res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
};

module.exports = { registerRules, register, loginRules, login };
