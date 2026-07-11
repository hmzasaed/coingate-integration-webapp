const express = require('express');
const { register, login, logout } = require('../controllers/authController');
const { validate, registerRules } = require('../utils/validators');

const router = express.Router();

router.post('/register', registerRules, validate, register);
router.post('/login', login);
router.post('/logout', logout);

module.exports = router;
