const Pizza = require('../models/Pizza');
const { successResponse, errorResponse } = require('../utils/apiResponse');

const getAllPizzas = async (req, res) => {
  try {
    const { category, search, page = 1, limit = 12 } = req.query;
    const query = {};
    if (category && category !== 'all') query.category = category;
    if (search) query.name = { $regex: search, $options: 'i' };

    const total = await Pizza.countDocuments(query);
    const pizzas = await Pizza.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ isFeatured: -1, createdAt: -1 });

    return successResponse(res, 200, 'Pizzas fetched', {
      pizzas,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const getFeaturedPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find({ isFeatured: true, isAvailable: true }).limit(6);
    return successResponse(res, 200, 'Featured pizzas fetched', pizzas);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const getPizzaById = async (req, res) => {
  try {
    const pizza = await Pizza.findById(req.params.id);
    if (!pizza) return errorResponse(res, 404, 'Pizza not found');
    return successResponse(res, 200, 'Pizza fetched', pizza);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const createPizza = async (req, res) => {
  try {
    const pizza = await Pizza.create(req.body);
    return successResponse(res, 201, 'Pizza created', pizza);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const updatePizza = async (req, res) => {
  try {
    const pizza = await Pizza.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!pizza) return errorResponse(res, 404, 'Pizza not found');
    return successResponse(res, 200, 'Pizza updated', pizza);
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

const deletePizza = async (req, res) => {
  try {
    const pizza = await Pizza.findByIdAndDelete(req.params.id);
    if (!pizza) return errorResponse(res, 404, 'Pizza not found');
    return successResponse(res, 200, 'Pizza deleted');
  } catch (error) {
    return errorResponse(res, 500, error.message);
  }
};

module.exports = {
  getAllPizzas,
  getFeaturedPizzas,
  getPizzaById,
  createPizza,
  updatePizza,
  deletePizza,
};
