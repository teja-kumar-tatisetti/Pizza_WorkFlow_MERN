const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema(
  {
    itemName: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['base', 'sauce', 'cheese', 'vegetable', 'meat', 'other'],
      required: true,
    },
    quantity: { type: Number, required: true, default: 0 },
    unit: { type: String, default: 'units' },
    threshold: { type: Number, default: 20 },
    pricePerUnit: { type: Number, default: 0 },
    supplier: { type: String, default: '' },
    isLowStock: { type: Boolean, default: false },
    lastRestocked: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

inventorySchema.pre('save', function (next) {
  this.isLowStock = this.quantity <= this.threshold;
  next();
});

module.exports = mongoose.model('Inventory', inventorySchema);
