const cron = require('node-cron');
const Product = require('../models/Product');
const User = require('../models/User');
const { sendExpiryNotification, getDaysLeft } = require('./notificationService');

const runExpiryCheck = async () => {
  console.log('[ExpiryGuard Cron] Running expiry check at', new Date().toISOString());
  try {
    const products = await Product.find({});
    for (const product of products) {
      const daysLeft = getDaysLeft(product.expiryDate);
      let changed = false;

      // Update status
      let newStatus = 'active';
      if (daysLeft <= 0) newStatus = 'expired';
      else if (daysLeft <= 7) newStatus = 'expiring_soon';
      if (product.status !== newStatus) {
        product.status = newStatus;
        changed = true;
      }

      // Notifications
      const user = await User.findById(product.userId);
      if (!user) continue;

      if (daysLeft <= 0 && !product.notificationSent.expired) {
        try { await sendExpiryNotification(user, product, 'expired'); } catch (e) { console.error('Email error:', e.message); }
        product.notificationSent.expired = true;
        changed = true;
      } else if (daysLeft <= 3 && daysLeft > 0 && !product.notificationSent.threeDays) {
        try { await sendExpiryNotification(user, product, 'threeDays'); } catch (e) { console.error('Email error:', e.message); }
        product.notificationSent.threeDays = true;
        changed = true;
      } else if (daysLeft <= 7 && daysLeft > 3 && !product.notificationSent.sevenDays) {
        try { await sendExpiryNotification(user, product, 'sevenDays'); } catch (e) { console.error('Email error:', e.message); }
        product.notificationSent.sevenDays = true;
        changed = true;
      }

      if (changed) await product.save();
    }
    console.log(`[ExpiryGuard Cron] Checked ${products.length} products`);
  } catch (err) {
    console.error('[ExpiryGuard Cron] Error:', err.message);
  }
};

const startCronService = () => {
  // Run daily at 8:00 AM
  cron.schedule('0 8 * * *', runExpiryCheck, { timezone: 'UTC' });
  console.log('[ExpiryGuard Cron] Scheduled daily check at 8:00 AM UTC');
};

module.exports = { startCronService, runExpiryCheck };
