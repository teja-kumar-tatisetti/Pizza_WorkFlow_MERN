const crypto = require('crypto');
const razorpay = require('../config/razorpay');
const Payment = require('../models/Payment');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const createRazorpayOrder = async (req, res) => {
  try {
    if (!razorpay) {
      return errorResponse(res, 503, 'Payment gateway not configured. Add Razorpay keys to .env');
    }
    const { amount } = req.body;
    const options = {
      amount: Math.round(amount * 100), // in paise
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
    };
    const order = await razorpay.orders.create(options);
    return successResponse(res, 200, 'Razorpay order created', {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const verifyPayment = async (req, res) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, amount } = req.body;

    if (!process.env.RAZORPAY_KEY_SECRET) {
      return errorResponse(res, 503, 'Payment gateway not configured');
    }

    const body = razorpayOrderId + '|' + razorpayPaymentId;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== razorpaySignature) {
      return errorResponse(res, 400, 'Payment verification failed');
    }

    const payment = await Payment.create({
      user: req.user._id,
      order: req.body.orderId || null,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      amount,
      transactionStatus: 'paid',
    });

    return successResponse(res, 200, 'Payment verified successfully', payment);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

module.exports = { createRazorpayOrder, verifyPayment };
