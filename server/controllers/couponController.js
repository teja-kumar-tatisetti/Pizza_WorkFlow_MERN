const Coupon = require('../models/Coupon');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const validateCoupon = async (req, res) => {
  try {
    const { code, orderAmount } = req.body;
    if (!code || typeof code !== 'string') {
      return errorResponse(res, 400, 'Coupon code is required');
    }
    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });

    if (!coupon) return errorResponse(res, 404, 'Invalid coupon code');
    if (new Date() > coupon.expiryDate) return errorResponse(res, 400, 'Coupon has expired');
    if (coupon.usedCount >= coupon.usageLimit)
      return errorResponse(res, 400, 'Coupon usage limit reached');
    if (orderAmount < coupon.minOrderAmount) {
      return errorResponse(
        res,
        400,
        `Minimum order amount is ₹${coupon.minOrderAmount}`
      );
    }

    let discount = 0;
    if (coupon.discountType === 'percentage') {
      discount = Math.min((orderAmount * coupon.discountValue) / 100, coupon.maxDiscount);
    } else {
      discount = coupon.discountValue;
    }

    return successResponse(res, 200, 'Coupon applied', {
      couponId: coupon._id,
      discount: Math.round(discount),
      code: coupon.code,
    });
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const getAllCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    return successResponse(res, 200, 'Coupons fetched', coupons);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const createCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.create(req.body);
    return successResponse(res, 201, 'Coupon created', coupon);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const deleteCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.findByIdAndDelete(req.params.id);
    if (!coupon) return errorResponse(res, 404, 'Coupon not found');
    return successResponse(res, 200, 'Coupon deleted');
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

module.exports = { validateCoupon, getAllCoupons, createCoupon, deleteCoupon };
