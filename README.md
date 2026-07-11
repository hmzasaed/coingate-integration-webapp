# TechVerse Crypto Store

A full-stack crypto-enabled e-commerce store: **React (Vite + Tailwind)** frontend, **Node.js/Express** backend, **Firebase** (Auth + Firestore), and **CoinGate Sandbox** for cryptocurrency payments.

## Project Structure

```
techverse-crypto-store/
├── backend/          Express API, Firebase Admin, CoinGate integration, webhooks
└── frontend/          React app: storefront, cart, checkout, auth, user + admin dashboards
```

## 1. Prerequisites

- Node.js 18+
- A Firebase project (free "Spark" plan is fine) with **Firestore** and **Authentication** enabled
- A free CoinGate **Sandbox** account: https://sandbox.coingate.com

## 2. Firebase Setup

1. Create a project at https://console.firebase.google.com
2. Enable **Authentication** → Sign-in methods: Email/Password and Google
3. Enable **Firestore Database** (start in test mode for local dev, then lock down with security rules before production)
4. Get your **web app config** (Project Settings → General → Your apps) → paste into `frontend/.env`
5. Generate a **service account key** (Project Settings → Service Accounts → Generate new private key) → use its `project_id`, `client_email`, and `private_key` in `backend/.env`

## 3. CoinGate Sandbox Setup

1. Register at https://sandbox.coingate.com and verify your email
2. Go to **Apps → API Auth Tokens** and generate a sandbox API token
3. Put it in `backend/.env` as `COINGATE_API_KEY`
4. Sandbox payments are simulated — no real crypto is used

## 4. Backend Setup

```bash
cd backend
cp .env.example .env      # then fill in your real Firebase + CoinGate values
npm install
npm run dev                # starts on http://localhost:5000
```

## 5. Frontend Setup

```bash
cd frontend
cp .env.example .env      # fill in your Firebase web config + API base URL
npm install
npm run dev                # starts on http://localhost:5173
```

## 6. Seeding Sample Products

The storefront falls back to built-in sample products (`frontend/src/utils/sampleProducts.js`) if Firestore's `products` collection is empty, so the app works immediately. To use real data, add documents to a `products` collection in Firestore with fields:

```json
{
  "name": "AeroBook Pro 14",
  "category": "Laptops",
  "price": 1299,
  "discount": 10,
  "rating": 4.7,
  "reviewsCount": 212,
  "stock": 18,
  "description": "Ultra-light 14\" laptop with all-day battery life.",
  "image": "https://...",
  "images": ["https://...", "https://..."],
  "features": ["16GB RAM", "512GB SSD", "14-hr battery"]
}
```

## 7. Testing the CoinGate Payment Flow

1. Add a product to the cart → Checkout → fill shipping details → **Pay with Crypto**
2. You'll be redirected to CoinGate's hosted **sandbox** checkout page
3. Complete (or cancel) the simulated payment there
4. CoinGate sends a webhook to `POST /api/payments/webhook`, which updates the order/payment status in Firestore
5. You're redirected back to `/payment-success` or `/payment-failed`

> For local development, CoinGate's webhook needs a publicly reachable URL. Use a tunneling tool (e.g. ngrok) pointed at your local backend, and set that URL as `COINGATE_CALLBACK_URL` in `backend/.env` and in your CoinGate sandbox app settings.

## 8. REST API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | List products (optional `?category=`) |
| GET | `/api/products/:id` | Get a single product |
| POST | `/api/products` | Create product (admin) |
| PUT | `/api/products/:id` | Update product (admin) |
| DELETE | `/api/products/:id` | Delete product (admin) |
| POST | `/api/orders` | Create an order |
| GET | `/api/orders` | List orders (auth) |
| GET | `/api/orders/:id` | Get an order (auth) |
| POST | `/api/payments/create` | Create a CoinGate sandbox payment order |
| GET | `/api/payments/status/:id` | Get live payment status |
| POST | `/api/payments/webhook` | CoinGate webhook receiver |
| POST | `/api/auth/register` | Register with email/password |
| POST | `/api/auth/login` | Exchange a Firebase ID token for an API session token |
| POST | `/api/auth/logout` | Logout (client discards token) |

## 9. Payment Status Lifecycle

`Pending → Processing → Paid` (happy path), or `Canceled` / `Expired` / `Failed` / `Refunded`.

## 10. Making a User an Admin

Firebase Auth doesn't have roles built in. To promote a user to admin, edit their document in the `users` Firestore collection and set:

```json
{ "role": "admin" }
```

They'll get admin privileges (including `/admin` dashboard access) the next time they log in.

## 11. Deployment Notes

- **Backend**: deploy to any Node host (Render, Railway, Fly.io, a VPS). Set all `.env` values as real environment variables; never commit `.env`.
- **Frontend**: `npm run build` produces a static `dist/` folder deployable to Vercel, Netlify, or Firebase Hosting.
- Update `CLIENT_URL` (backend) and `VITE_API_BASE_URL` (frontend) to your production URLs.
- Switch `COINGATE_API_BASE` to CoinGate's live API (`https://api.coingate.com/v2`) and use a live API key only once you're ready to accept real payments — this project is wired for **Sandbox** by default.
- Lock down Firestore security rules before going live (the default test-mode rules are open to anyone).

## 12. Notes on Scope

This scaffold implements every feature area from the spec (catalog, cart, checkout, crypto payments + webhooks, auth, user & admin dashboards, REST API, responsive dark/light UI). Some admin areas (detailed analytics charts, full webhook audit log viewer) are intentionally left as light stubs with clear extension points — the data layer (`backend/services/firebaseService.js`) and API client (`frontend/src/services/api.js`) are structured so adding new fields/screens is straightforward.
