const svc = require('../services/firebaseService');

/**
 * CoinGate sandbox posts application/x-www-form-urlencoded data to this
 * endpoint whenever a payment's status changes. We look the payment up by
 * the CoinGate order id, then propagate the new status to both the
 * payment record and its parent order.
 *
 * Statuses from CoinGate: new, pending, confirming, paid, invalid,
 * expired, canceled, refunded. We map these to the store's own
 * Pending / Processing / Paid / Canceled / Expired / Failed / Refunded set.
 */
const STATUS_MAP = {
  new: 'Pending',
  pending: 'Pending',
  confirming: 'Processing',
  paid: 'Paid',
  invalid: 'Failed',
  expired: 'Expired',
  canceled: 'Canceled',
  refunded: 'Refunded',
};

async function handleCoingateWebhook(req, res, next) {
  try {
    const rawPayload = req.body && typeof req.body === 'object' ? req.body : {};
    const payload = rawPayload.data && typeof rawPayload.data === 'object' ? rawPayload.data : rawPayload;
    const mappedStatus = STATUS_MAP[payload.status] || 'Pending';
    const coingateOrderId = payload.id || payload.order_id || payload.coingate_order_id || payload.coingateOrderId;

    let payment = null;

    if (coingateOrderId) {
      const payments = await svc.getAll(svc.COLLECTIONS.PAYMENTS, { coingateOrderId: String(coingateOrderId) });
      payment = payments[0];
    }

    if (!payment && payload.order_id) {
      const payments = await svc.getAll(svc.COLLECTIONS.PAYMENTS, { orderId: String(payload.order_id) });
      payment = payments[0];
    }

    if (!payment) {
      console.warn('CoinGate webhook received but no matching payment was found.', payload);
      return res.status(200).send('ok');
    }

    await svc.update(svc.COLLECTIONS.PAYMENTS, payment.id, {
      paymentStatus: mappedStatus,
      status: mappedStatus,
      rawWebhookStatus: payload.status,
      rawWebhookPayload: payload,
    });

    await svc.update(svc.COLLECTIONS.ORDERS, payment.orderId, {
      paymentStatus: mappedStatus,
      status: mappedStatus,
    });

    res.status(200).send('ok');
  } catch (err) {
    next(err);
  }
}

module.exports = { handleCoingateWebhook };
