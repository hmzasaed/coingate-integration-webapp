const { coingateClient } = require('../config/coingate');

function getBaseUrl(envName, fallback) {
  const value = (process.env[envName] || '').trim().replace(/\/$/, '');
  return value || fallback;
}

function getCoinGateRedirectUrls() {
  const backendBaseUrl = getBaseUrl('BACKEND_PUBLIC_URL', `http://localhost:${process.env.PORT || 5000}`);
  const frontendBaseUrl = getBaseUrl('CLIENT_URL', getBaseUrl('PUBLIC_BASE_URL', 'http://localhost:5173'));

  return {
    callback_url: process.env.COINGATE_CALLBACK_URL || `${backendBaseUrl}/api/payments/webhook`,
    success_url: process.env.COINGATE_SUCCESS_URL || `${frontendBaseUrl}/payment-success`,
    cancel_url: process.env.COINGATE_CANCEL_URL || `${frontendBaseUrl}/payment-failed`,
  };
}

/**
 * Creates a CoinGate sandbox payment order.
 * Docs: https://developer.coingate.com/reference/create-order
 */
async function createPaymentOrder({ orderId, amount, currency = 'USD', receiveCurrency = 'BTC', title, customerEmail }) {
  const redirectUrls = getCoinGateRedirectUrls();
  const payload = {
    order_id: orderId,
    price_amount: Number(amount),
    price_currency: currency,
    receive_currency: receiveCurrency,
    title: title || `TechVerse Order ${orderId}`,
    description: `Order ${orderId} payment`,
    callback_url: redirectUrls.callback_url,
    success_url: redirectUrls.success_url,
    cancel_url: redirectUrls.cancel_url,
    purchaser_email: customerEmail,
  };

  const { data } = await coingateClient.post('/orders', payload);
  return data; // includes id, payment_url, status, token, etc.
}

/** Retrieves the current status of a CoinGate order by its CoinGate order id */
async function getPaymentStatus(coingateOrderId) {
  const { data } = await coingateClient.get(`/orders/${coingateOrderId}`);
  return data;
}

module.exports = { createPaymentOrder, getPaymentStatus, getCoinGateRedirectUrls };
