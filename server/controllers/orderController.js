const Order = require('../models/Order');
const { deductInventoryForOrder } = require('../services/inventoryService');
const { sendOrderConfirmationEmail } = require('../services/emailService');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createOrder = async (req, res) => {
  try {
    const {
      items,
      deliveryAddress,
      subtotal,
      discount,
      tax,
      deliveryFee,
      totalAmount,
      paymentId,
      coupon,
    } = req.body;

    const order = await Order.create({
      user: req.user._id,
      items,
      deliveryAddress,
      subtotal,
      discount: discount || 0,
      tax: tax || 0,
      deliveryFee: deliveryFee || 40,
      totalAmount,
      paymentId,
      paymentStatus: 'paid',
      coupon,
      status: 'order_received',
      statusHistory: [{ status: 'order_received', timestamp: new Date() }],
    });

    // Deduct inventory
    await deductInventoryForOrder(items);

    // Send confirmation email (non-blocking — don't let email failure break the response)
    try {
      const populatedOrder = await Order.findById(order._id).populate('user', 'name email');
      await sendOrderConfirmationEmail(
        populatedOrder.user.email,
        populatedOrder.user.name,
        populatedOrder
      );
    } catch (emailError) {
      console.error('Order confirmation email failed:', emailError.message);
    }

    return successResponse(res, 201, 'Order created successfully', order);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    return successResponse(res, 200, 'Orders fetched', orders);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) return errorResponse(res, 404, 'Order not found');
    if (
      order.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return errorResponse(res, 403, 'Not authorized');
    }
    return successResponse(res, 200, 'Order fetched', order);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const getAllOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    return successResponse(res, 200, 'All orders fetched', {
      orders,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status, note } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return errorResponse(res, 404, 'Order not found');

    order.status = status;
    order.statusHistory.push({ status, timestamp: new Date(), note });
    await order.save();

    return successResponse(res, 200, 'Order status updated', order);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const getOrderStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const activeOrders = await Order.countDocuments({
      status: { $nin: ['delivered', 'cancelled'] },
    });
    const revenue = await Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);
    const dailySales = await Order.aggregate([
      {
        $match: {
          paymentStatus: 'paid',
          createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          sales: { $sum: '$totalAmount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    return successResponse(res, 200, 'Stats fetched', {
      totalOrders,
      activeOrders,
      totalRevenue: revenue[0]?.total || 0,
      dailySales,
    });
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  getOrderStats,
};
