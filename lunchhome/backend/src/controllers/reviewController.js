const { body } = require('express-validator');
const Review = require('../models/Review');

const reviewRules = [
  body('vendorId').notEmpty().withMessage('vendorId required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('rating must be 1-5')
];

const createReview = async (req, res) => {
  const { vendorId, rating, comment } = req.body;

  const review = await Review.findOneAndUpdate(
    { user: req.user._id, vendor: vendorId },
    { rating, comment, user: req.user._id, vendor: vendorId },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  res.status(201).json(review);
};

module.exports = { reviewRules, createReview };
