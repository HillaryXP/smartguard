require('dotenv').config();
const dns = require('dns');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { startCronService } = require('./services/cronService');

if (process.env.MONGO_URI?.startsWith('mongodb+srv://')) {
  dns.setServers(['8.8.8.8']);
}

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/barcode', require('./routes/barcode'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    time: new Date()
  });
});

// Seed demo products
const seedDemoProducts = async () => {
  const Product = require('./models/Product');
  const User = require('./models/User');

  const count = await Product.countDocuments();

  if (count > 0) return;

  const demoUser = await User.findOne();

  if (!demoUser) return;

  const now = new Date();

  const seed = [
    {
      name: 'Organic Oat Milk',
      brand: 'Oatly',
      category: 'Beverages',
      expiryDate: new Date(now.getTime() + 30 * 86400000),
      quantity: 2,
      unit: 'cartons',
      barcode: '7394376616241'
    },
    {
      name: 'Paracetamol 500mg',
      brand: 'Panadol',
      category: 'Medicines',
      expiryDate: new Date(now.getTime() + 5 * 86400000),
      quantity: 1,
      unit: 'pack',
      barcode: '5000158011038'
    },
    {
      name: 'Whole Grain Bread',
      brand: 'Warburtons',
      category: 'Bakery',
      expiryDate: new Date(now.getTime() + 2 * 86400000),
      quantity: 1,
      unit: 'loaf',
      barcode: '5010044005480'
    },
    {
      name: 'Orange Juice',
      brand: 'Tropicana',
      category: 'Beverages',
      expiryDate: new Date(now.getTime() - 2 * 86400000),
      quantity: 1,
      unit: 'bottle',
      barcode: '0048500205761'
    },
    {
      name: 'Greek Yogurt',
      brand: 'Chobani',
      category: 'Dairy',
      expiryDate: new Date(now.getTime() + 14 * 86400000),
      quantity: 3,
      unit: 'cups',
      barcode: '0818290001565'
    }
  ];

  for (const p of seed) {
    await Product.create({
      ...p,
      userId: demoUser._id
    });
  }

  console.log('[ExpiryGuard] Demo products seeded');
};

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('[ExpiryGuard] Connected to MongoDB');

    await seedDemoProducts();

    startCronService();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log('[ExpiryGuard] Server running on port ${PORT}');
    });
  })
  .catch((err) => {
    console.error(
      '[ExpiryGuard] MongoDB connection error:',
      err.message
    );

    process.exit(1);
  });