const jwt = require('jsonwebtoken');
const { authAdmin, db } = require('../config/firebase');
const { COLLECTIONS } = require('../services/firebaseService');

function signToken(user) {
  return jwt.sign(
    { uid: user.uid, email: user.email, role: user.role || 'customer' },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

/**
 * Registers a user in Firebase Authentication and mirrors a profile
 * document in the "users" Firestore collection.
 */
async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const userRecord = await authAdmin.createUser({ email, password, displayName: name });

    await db.collection(COLLECTIONS.USERS).doc(userRecord.uid).set({
      name,
      email,
      role: 'customer',
      createdAt: new Date().toISOString(),
    });

    const token = signToken({ uid: userRecord.uid, email, role: 'customer' });
    res.status(201).json({ success: true, token, user: { uid: userRecord.uid, name, email } });
  } catch (err) {
    next(err);
  }
}

/**
 * Login is verified client-side via Firebase Auth SDK (email/password or Google).
 * The client sends the resulting Firebase ID token here; we verify it and
 * issue our own short-lived API session token used by the rest of this API.
 */
async function login(req, res, next) {
  try {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ success: false, message: 'idToken is required' });
    }

    const decoded = await authAdmin.verifyIdToken(idToken);
    const profileDoc = await db.collection(COLLECTIONS.USERS).doc(decoded.uid).get();
    const profile = profileDoc.exists ? profileDoc.data() : {};

    const token = signToken({ uid: decoded.uid, email: decoded.email, role: profile.role || 'customer' });
    res.json({ success: true, token, user: { uid: decoded.uid, email: decoded.email, ...profile } });
  } catch (err) {
    next(err);
  }
}

async function logout(req, res) {
  // Stateless JWTs: logout is handled client-side by discarding the token.
  res.json({ success: true, message: 'Logged out' });
}

module.exports = { register, login, logout };
