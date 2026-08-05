const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  barcode: { type: String },
  name: { type: String, required: true, trim: true },
  brand: { type: String, trim: true },
  category: { type: String, trim: true },
  quantity: { type: Number, default: 1 },
  unit: { type: String, default: 'pieces' },
  manufactureDate: { type: Date },
  expiryDate: { type: Date, required: true },
  imageUrl: { type: String },
  status: {
    type: String,
    enum: ['active', 'expiring_soon', 'expired'],
    default: 'active',
  },
  notificationSent: {
    sevenDays: { type: Boolean, default: false },
    threeDays: { type: Boolean, default: false },
    expired: { type: Boolean, default: false },
  },
  addedAt: { type: Date, default: Date.now },
});

// Auto-compute status before save
productSchema.pre('save', function (next) {
  const now = new Date();
  const diffMs = this.expiryDate - now;
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) this.status = 'expired';
  else if (diffDays <= 7) this.status = 'expiring_soon';
  else this.status = 'active';
  next();
});

module.exports = mongoose.model('Product', productSchema);
