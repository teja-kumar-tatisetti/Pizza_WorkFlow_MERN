const Inventory = require('../models/Inventory');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getInventory = async (req, res) => {
  try {
    const { category, search, lowStock } = req.query;
    const query = {};
    if (category) query.category = category;
    if (search) query.itemName = { $regex: search, $options: 'i' };
    if (lowStock === 'true') query.isLowStock = true;

    const items = await Inventory.find(query).sort({ category: 1, itemName: 1 });
    return successResponse(res, 200, 'Inventory fetched', items);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const createInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.create(req.body);
    return successResponse(res, 201, 'Inventory item created', item);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const updateInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return errorResponse(res, 404, 'Item not found');
    return successResponse(res, 200, 'Item updated', item);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const deleteInventoryItem = async (req, res) => {
  try {
    const item = await Inventory.findByIdAndDelete(req.params.id);
    if (!item) return errorResponse(res, 404, 'Item not found');
    return successResponse(res, 200, 'Item deleted');
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const getLowStockItems = async (req, res) => {
  try {
    const items = await Inventory.find({ isLowStock: true });
    return successResponse(res, 200, 'Low stock items', items);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const getInventoryStats = async (req, res) => {
  try {
    const total = await Inventory.countDocuments();
    const lowStock = await Inventory.countDocuments({ isLowStock: true });
    const byCategory = await Inventory.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          totalQty: { $sum: '$quantity' },
        },
      },
    ]);
    return successResponse(res, 200, 'Stats fetched', { total, lowStock, byCategory });
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

module.exports = {
  getInventory,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
  getLowStockItems,
  getInventoryStats,
};
