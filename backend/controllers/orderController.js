const svc = require('../services/firebaseService');

async function createOrder(req, res, next) {
  try {
    const order = await svc.create(svc.COLLECTIONS.ORDERS, {
      ...req.body,
      status: 'Pending',
    });
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
}

async function listOrders(req, res, next) {
  try {
    const filters = req.user?.role === 'admin' ? {} : { userId: req.user?.uid };
    const orders = await svc.getAll(svc.COLLECTIONS.ORDERS, filters);
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
}

async function getOrder(req, res, next) {
  try {
    const order = await svc.getById(svc.COLLECTIONS.ORDERS, req.params.id);
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
}

module.exports = { createOrder, listOrders, getOrder };
