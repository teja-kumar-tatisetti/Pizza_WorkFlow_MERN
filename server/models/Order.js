const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  pizza: { type: mongoose.Schema.Types.ObjectId, ref: 'Pizza' },
  name: String,
  image: String,
  quantity: { type: Number, default: 1 },
  price: Number,
  customization: {
    base: String,
    sauce: String,
    cheese: String,
    toppings: [String],
    extraPrice: { type: Number, default: 0 },
  },
});

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderNumber: { type: String, unique: true },
    items: [orderItemSchema],
    deliveryAddress: {
      fullName: String,
      mobile: String,
      address: String,
      city: String,
      state: String,
      postalCode: String,
    },
    coupon: { type: mongoose.Schema.Types.ObjectId, ref: 'Coupon' },
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    deliveryFee: { type: Number, default: 40 },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: [
        'order_received',
        'confirmed',
        'preparing',
        'in_kitchen',
        'baking',
        'ready',
        'out_for_delivery',
        'delivered',
        'cancelled',
      ],
      default: 'order_received',
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    paymentId: String,
    estimatedDelivery: { type: Date },
    statusHistory: [
      {
        status: String,
        timestamp: { type: Date, default: Date.now },
        note: String,
      },
    ],
  },
  { timestamps: true }
);

orderSchema.pre('save', function (next) {
  if (!this.orderNumber) {
    this.orderNumber = 'PH' + Date.now().toString().slice(-8);
  }
  if (!this.estimatedDelivery) {
    this.estimatedDelivery = new Date(Date.now() + 45 * 60 * 1000);
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
