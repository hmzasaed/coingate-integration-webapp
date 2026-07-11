const express = require('express');
const { createPayment, confirmPayment, cancelPayment, getStatus } = require('../controllers/paymentController');
const { handleCoingateWebhook } = require('../webhooks/coingateWebhook');
const { validate, paymentRules } = require('../utils/validators');

const router = express.Router();

router.post('/create', paymentRules, validate, createPayment);
router.post('/confirm', confirmPayment);
router.post('/cancel', cancelPayment);
router.get('/status/:id', getStatus);

// CoinGate posts x-www-form-urlencoded data - handled with express.urlencoded in server.js
router.post('/webhook', handleCoingateWebhook);

module.exports = router;
