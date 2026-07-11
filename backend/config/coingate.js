/**
 * Central CoinGate sandbox configuration.
 * All requests to CoinGate should use this base client.
 */
const axios = require('axios');

const coingateClient = axios.create({
  baseURL: process.env.COINGATE_API_BASE || 'https://api-sandbox.coingate.com/v2',
  headers: {
    Authorization: `Token ${process.env.COINGATE_API_KEY}`,
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

module.exports = { coingateClient };
