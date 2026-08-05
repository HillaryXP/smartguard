/**
 * ExpiryGuard IoT Simulator
 * Simulates an IoT sensor device sending product data to the API.
 * Run with: node iotSimulator.js
 */

require('dotenv').config();
const axios = require('axios');

const API_URL = `http://localhost:${process.env.PORT || 5000}/api`;

// Simulated IoT device JWT — replace with a real token from /api/auth/login
const IOT_TOKEN = process.env.IOT_TEST_TOKEN || 'REPLACE_WITH_JWT_TOKEN';

const sampleProducts = [
  {
    name: 'Smart Sensor Product A',
    brand: 'IoT Brand',
    category: 'Simulated',
    barcode: '1234567890123',
    quantity: 1,
    unit: 'units',
    expiryDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    name: 'Smart Sensor Product B',
    brand: 'IoT Brand',
    category: 'Simulated',
    barcode: '9876543210987',
    quantity: 3,
    unit: 'packs',
    expiryDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const simulateDevice = async () => {
  console.log('🤖 [IoT Simulator] Starting simulation...\n');

  for (const product of sampleProducts) {
    try {
      console.log(`📦 Sending product: "${product.name}"`);
      const response = await axios.post(`${API_URL}/products`, product, {
        headers: { Authorization: `Bearer ${IOT_TOKEN}` },
      });
      console.log(`✅ Success: ${response.data.name} (ID: ${response.data._id})`);
      console.log(`   Expiry: ${new Date(response.data.expiryDate).toDateString()}`);
      console.log(`   Status: ${response.data.status}\n`);
    } catch (err) {
      const msg = err.response?.data?.message || err.message;
      console.error(`❌ Failed to send "${product.name}": ${msg}\n`);
    }
    // Simulate sensor delay
    await new Promise((r) => setTimeout(r, 1000));
  }

  console.log('🏁 [IoT Simulator] Simulation complete.');
};

simulateDevice();
