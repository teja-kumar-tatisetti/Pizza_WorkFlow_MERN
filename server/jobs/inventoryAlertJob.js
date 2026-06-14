const cron = require('node-cron');
const Inventory = require('../models/Inventory');
const { sendLowStockAlert } = require('../services/emailService');

const startInventoryAlertJob = () => {
  // Run every day at 8 AM
  cron.schedule('0 8 * * *', async () => {
    try {
      const lowStockItems = await Inventory.find({ isLowStock: true });
      if (lowStockItems.length > 0) {
        await sendLowStockAlert(lowStockItems);
        console.log(`📧 Low stock alert sent for ${lowStockItems.length} items`);
      }
    } catch (error) {
      console.error('Inventory alert job error:', error.message);
    }
  });
  console.log('✅ Inventory alert cron job started');
};

module.exports = { startInventoryAlertJob };
