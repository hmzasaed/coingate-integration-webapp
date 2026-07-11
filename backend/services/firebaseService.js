const { db } = require('../config/firebase');

/**
 * Thin data-access layer over Firestore collections.
 * Keeping this separate from controllers makes it easy to swap
 * Firestore for another database later without touching route logic.
 */
const COLLECTIONS = {
  PRODUCTS: 'products',
  ORDERS: 'orders',
  PAYMENTS: 'payments',
  USERS: 'users',
  CATEGORIES: 'categories',
  REVIEWS: 'reviews',
  WISHLIST: 'wishlist',
};

async function getAll(collection, filters = {}) {
  let ref = db.collection(collection);
  Object.entries(filters).forEach(([field, value]) => {
    ref = ref.where(field, '==', value);
  });
  const snapshot = await ref.get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

async function getById(collection, id) {
  const doc = await db.collection(collection).doc(id).get();
  if (!doc.exists) return null;
  return { id: doc.id, ...doc.data() };
}

async function create(collection, data) {
  const docRef = await db.collection(collection).add({
    ...data,
    createdAt: new Date().toISOString(),
  });
  const doc = await docRef.get();
  return { id: doc.id, ...doc.data() };
}

async function update(collection, id, data) {
  await db.collection(collection).doc(id).update({
    ...data,
    updatedAt: new Date().toISOString(),
  });
  return getById(collection, id);
}

async function remove(collection, id) {
  await db.collection(collection).doc(id).delete();
  return { id };
}

module.exports = { COLLECTIONS, getAll, getById, create, update, remove };
