require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Menu = require('../models/Menu');

(async () => {
  await connectDB();
  await User.deleteMany({});
  await Menu.deleteMany({});

  const [admin, user, vendor] = await User.create([
    {
      name: 'Admin',
      email: 'admin@lunchhome.com',
      password: 'Admin@123',
      role: 'admin',
      isApproved: true
    },
    {
      name: 'Karthik User',
      email: 'user@lunchhome.com',
      password: 'User@123',
      role: 'user',
      isApproved: true,
      address: 'MG Road, Bengaluru'
    },
    {
      name: 'Homely Meals Mess',
      email: 'vendor@lunchhome.com',
      password: 'Vendor@123',
      role: 'vendor',
      isApproved: true,
      address: 'Indiranagar, Bengaluru'
    }
  ]);

  await Menu.create([
    {
      vendor: vendor._id,
      title: 'South Indian Lunch Box',
      description: 'Rice, sambar, poriyal, curd and pickle',
      date: new Date(),
      price: 120,
      isAvailable: true
    },
    {
      vendor: vendor._id,
      title: 'North Indian Lunch Box',
      description: 'Jeera rice, dal makhani, paneer gravy and salad',
      date: new Date(),
      price: 150,
      isAvailable: true
    }
  ]);

  console.log('Sample seed completed');
  console.table([
    { role: admin.role, email: admin.email, password: 'Admin@123' },
    { role: user.role, email: user.email, password: 'User@123' },
    { role: vendor.role, email: vendor.email, password: 'Vendor@123' }
  ]);
  process.exit(0);
})();
