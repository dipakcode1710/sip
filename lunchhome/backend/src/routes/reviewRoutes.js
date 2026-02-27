const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const { reviewRules, createReview } = require('../controllers/reviewController');

const router = express.Router();

router.post('/', protect, authorize('user'), reviewRules, validate, createReview);

module.exports = router;
