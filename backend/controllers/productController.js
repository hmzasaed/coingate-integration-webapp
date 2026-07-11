const svc = require('../services/firebaseService');

async function listProducts(req, res, next) {
  try {
    const { category } = req.query;
    const filters = category ? { category } : {};
    const products = await svc.getAll(svc.COLLECTIONS.PRODUCTS, filters);
    res.json({ success: true, data: products });
  } catch (err) {
    next(err);
  }
}

async function getProduct(req, res, next) {
  try {
    const product = await svc.getById(svc.COLLECTIONS.PRODUCTS, req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

async function createProduct(req, res, next) {
  try {
    const product = await svc.create(svc.COLLECTIONS.PRODUCTS, req.body);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

async function updateProduct(req, res, next) {
  try {
    const product = await svc.update(svc.COLLECTIONS.PRODUCTS, req.params.id, req.body);
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

async function deleteProduct(req, res, next) {
  try {
    await svc.remove(svc.COLLECTIONS.PRODUCTS, req.params.id);
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct };
