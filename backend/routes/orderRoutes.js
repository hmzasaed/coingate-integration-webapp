const express = require('express');
const { createOrder, listOrders, getOrder } = require('../controllers/orderController');
const { requireAuth } = require('../middleware/auth');
const { validate, orderRules } = require('../utils/validators');

const router = express.Router();

router.post('/', orderRules, validate, createOrder);
router.get('/', requireAuth, listOrders);
router.get('/:id', requireAuth, getOrder);

module.exports = router;
