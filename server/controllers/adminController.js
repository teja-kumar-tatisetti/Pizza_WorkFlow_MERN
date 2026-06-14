const User = require('../models/User');
const Order = require('../models/Order');
const Pizza = require('../models/Pizza');
const Inventory = require('../models/Inventory');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalOrders = await Order.countDocuments();
    const activeOrders = await Order.countDocuments({
      status: { $nin: ['delivered', 'cancelled'] },
    });
    const lowStockItems = await Inventory.countDocuments({ isLowStock: true });

    const revenueData = await Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);

    const monthlyRevenue = await Order.aggregate([
      {
        $match: {
          paymentStatus: 'paid',
          createdAt: { $gte: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000) },
        },
      },
      {
        $group: {
          _id: { $month: '$createdAt' },
          revenue: { $sum: '$totalAmount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const topPizzas = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.name',
          count: { $sum: '$items.quantity' },
          revenue: {
            $sum: { $multiply: ['$items.price', '$items.quantity'] },
          },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    return successResponse(res, 200, 'Dashboard stats fetched', {
      totalUsers,
      totalOrders,
      activeOrders,
      lowStockItems,
      totalRevenue: revenueData[0]?.total || 0,
      monthlyRevenue,
      topPizzas,
    });
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).sort({ createdAt: -1 });
    return successResponse(res, 200, 'Users fetched', users);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

module.exports = { getDashboardStats, getAllUsers };
