/**
 * Firebase Admin SDK initialization.
 * Uses a service account loaded from environment variables so no JSON
 * key file needs to be committed to the repo.
 */
const admin = require('firebase-admin');

function parsePrivateKey(rawValue) {
  if (!rawValue) return '';

  const trimmed = rawValue.trim();
  if (!trimmed) return '';

  const pemMatch = trimmed.match(/-----BEGIN PRIVATE KEY-----[\s\S]*-----END PRIVATE KEY-----/);
  if (pemMatch) {
    return pemMatch[0].replace(/\\n/g, '\n').replace(/\r\n/g, '\n');
  }

  if (trimmed.startsWith('{')) {
    const serviceAccountMatch = trimmed.match(/"private_key"\s*:\s*"([\s\S]*?)"\s*(,|}|$)/);
    if (serviceAccountMatch?.[1]) {
      return serviceAccountMatch[1]
        .replace(/\\r\\n/g, '\n')
        .replace(/\\n/g, '\n')
        .replace(/\r\n/g, '\n')
        .replace(/\n/g, '\n');
    }

    try {
      const parsed = JSON.parse(trimmed);
      if (parsed.private_key) {
        return parsed.private_key.replace(/\\n/g, '\n');
      }
      if (parsed.privateKey) {
        return parsed.privateKey.replace(/\\n/g, '\n');
      }
    } catch (error) {
      console.warn('FIREBASE_PRIVATE_KEY is not valid JSON. Falling back to the raw value.', error.message);
    }
  }

  return trimmed.replace(/\\n/g, '\n');
}

function initFirebase() {
  if (admin.apps.length) return admin;

  const privateKey = parsePrivateKey(process.env.FIREBASE_PRIVATE_KEY || '');

  if (!privateKey) {
    throw new Error('FIREBASE_PRIVATE_KEY is missing or invalid. Provide the Firebase service account private key as a PEM string or JSON object.');
  }

  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey,
    }),
    databaseURL: process.env.FIREBASE_DATABASE_URL,
  });

  return admin;
}

const firebaseAdmin = initFirebase();
const db = firebaseAdmin.firestore();
const authAdmin = firebaseAdmin.auth();

module.exports = { admin: firebaseAdmin, db, authAdmin };
