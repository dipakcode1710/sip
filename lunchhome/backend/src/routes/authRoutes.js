const express = require('express');
const validate = require('../middleware/validateMiddleware');
const { registerRules, register, loginRules, login } = require('../controllers/authController');

const router = express.Router();

router.post('/register', registerRules, validate, register);
router.post('/login', loginRules, validate, login);

module.exports = router;
