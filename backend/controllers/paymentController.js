const { createPaymentOrder, getPaymentStatus } = require('../services/coingateService');
const svc = require('../services/firebaseService');

async function createPayment(req, res, next) {
  try {
    const { orderId, amount, currency, receiveCurrency, customerEmail } = req.body;

    const order = await svc.getById(svc.COLLECTIONS.ORDERS, orderId);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });

    const coingateOrder = await createPaymentOrder({
      orderId,
      amount,
      currency,
      receiveCurrency: receiveCurrency || 'BTC',
      title: `TechVerse Order #${orderId}`,
      customerEmail,
    });

    const payment = await svc.create(svc.COLLECTIONS.PAYMENTS, {
      orderId,
      invoiceId: `CG-${coingateOrder?.id || orderId}`,
      currency,
      paymentStatus: 'pending',
      amount,
      receiveCurrency: receiveCurrency || 'BTC',
      customerEmail,
      demo: false,
      coingateOrderId: coingateOrder?.id ? String(coingateOrder.id) : null,
      coingateToken: coingateOrder?.token || null,
      paymentUrl: coingateOrder?.payment_url || null,
      createdAt: new Date().toISOString(),
    });

    await svc.update(svc.COLLECTIONS.ORDERS, orderId, {
      paymentId: payment.id,
      paymentMethod: 'CoinGate',
      paymentStatus: 'pending',
      orderStatus: 'pending',
    });

    res.status(201).json({
      success: true,
      data: {
        invoiceId: `CG-${coingateOrder?.id || orderId}`,
        orderId,
        paymentId: payment.id,
        paymentUrl: coingateOrder?.payment_url || null,
        coingateOrderId: coingateOrder?.id || null,
        amount,
        currency,
        receiveCurrency: receiveCurrency || 'BTC',
        customerEmail,
        status: 'pending',
      },
    });
  } catch (err) {
    next(err);
  }
}

async function confirmPayment(req, res, next) {
  try {
    const { paymentId, orderId } = req.body;
    const payment = await svc.getById(svc.COLLECTIONS.PAYMENTS, paymentId);
    if (!payment) return res.status(404).json({ success: false, message: 'Payment not found' });

    const transactionHash = `0x${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;

    await svc.update(svc.COLLECTIONS.PAYMENTS, paymentId, {
      paymentStatus: 'paid',
      transactionHash,
      confirmations: 12,
    });

    await svc.update(svc.COLLECTIONS.ORDERS, orderId || payment.orderId, {
      paymentStatus: 'paid',
      orderStatus: 'confirmed',
      transactionHash,
      confirmedAt: new Date().toISOString(),
    });

    res.json({ success: true, payment_status: 'paid', order_status: 'confirmed', transactionHash });
  } catch (err) {
    next(err);
  }
}

async function cancelPayment(req, res, next) {
  try {
    const { paymentId, orderId } = req.body;
    const payment = await svc.getById(svc.COLLECTIONS.PAYMENTS, paymentId);
    if (!payment) return res.status(404).json({ success: false, message: 'Payment not found' });

    await svc.update(svc.COLLECTIONS.PAYMENTS, paymentId, {
      paymentStatus: 'cancelled',
      reason: 'Payment not received',
    });

    if (orderId || payment.orderId) {
      await svc.update(svc.COLLECTIONS.ORDERS, orderId || payment.orderId, {
        paymentStatus: 'cancelled',
        orderStatus: 'cancelled',
      });
    }

    res.json({ success: false, payment_status: 'cancelled' });
  } catch (err) {
    next(err);
  }
}

async function getStatus(req, res, next) {
  try {
    const payment = await svc.getById(svc.COLLECTIONS.PAYMENTS, req.params.id);
    if (!payment) return res.status(404).json({ success: false, message: 'Payment not found' });

    res.json({ success: true, data: { ...payment, status: payment.paymentStatus } });
  } catch (err) {
    next(err);
  }
}

module.exports = { createPayment, confirmPayment, cancelPayment, getStatus };
