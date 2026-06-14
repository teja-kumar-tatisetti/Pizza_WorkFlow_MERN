export const PIZZA_BASES = [
  { id: 'thin-crust', name: 'Thin Crust', description: 'Light & crispy', price: 0, emoji: '🫓' },
  { id: 'hand-tossed', name: 'Hand Tossed', description: 'Classic style', price: 20, emoji: '🍕' },
  { id: 'pan-pizza', name: 'Pan Pizza', description: 'Thick & fluffy', price: 30, emoji: '🟡' },
  { id: 'cheese-burst', name: 'Cheese Burst', description: 'Cheese-stuffed crust', price: 60, emoji: '🧀' },
  { id: 'whole-wheat', name: 'Whole Wheat', description: 'Healthy option', price: 40, emoji: '🌾' },
];

export const PIZZA_SAUCES = [
  { id: 'tomato', name: 'Tomato', description: 'Classic marinara', price: 0, color: '#e74c3c' },
  { id: 'barbecue', name: 'Barbecue', description: 'Smoky & sweet', price: 20, color: '#8B4513' },
  { id: 'white-sauce', name: 'White Sauce', description: 'Creamy & rich', price: 25, color: '#f5f5f5' },
  { id: 'pesto', name: 'Pesto', description: 'Fresh basil', price: 30, color: '#27ae60' },
  { id: 'spicy', name: 'Spicy Sauce', description: 'Extra hot', price: 15, color: '#c0392b' },
];

export const PIZZA_CHEESES = [
  { id: 'mozzarella', name: 'Mozzarella', description: 'Classic stretchy', price: 0, emoji: '🧀' },
  { id: 'cheddar', name: 'Cheddar', description: 'Sharp & tangy', price: 30, emoji: '🟡' },
  { id: 'parmesan', name: 'Parmesan', description: 'Rich & nutty', price: 40, emoji: '⭐' },
  { id: 'mixed', name: 'Mixed Cheese', description: 'Best of all', price: 50, emoji: '🎉' },
];

export const PIZZA_TOPPINGS_VEG = [
  { id: 'onion', name: 'Onion', price: 20, emoji: '🧅', color: '#9b59b6' },
  { id: 'corn', name: 'Corn', price: 25, emoji: '🌽', color: '#f1c40f' },
  { id: 'mushroom', name: 'Mushroom', price: 30, emoji: '🍄', color: '#8B4513' },
  { id: 'olive', name: 'Olive', price: 35, emoji: '🫒', color: '#2c3e50' },
  { id: 'capsicum', name: 'Capsicum', price: 25, emoji: '🫑', color: '#27ae60' },
  { id: 'jalapeno', name: 'Jalapeño', price: 30, emoji: '🌶️', color: '#e74c3c' },
];

export const PIZZA_TOPPINGS_NONVEG = [
  { id: 'chicken', name: 'Chicken', price: 60, emoji: '🍗', color: '#e67e22' },
  { id: 'pepperoni', name: 'Pepperoni', price: 70, emoji: '🔴', color: '#c0392b' },
  { id: 'sausage', name: 'Sausage', price: 65, emoji: '🌭', color: '#922b21' },
];

export const ORDER_STATUSES = [
  { key: 'order_received', label: 'Order Received', icon: '📋', description: 'We got your order!' },
  { key: 'confirmed', label: 'Confirmed', icon: '✅', description: 'Order confirmed by kitchen' },
  { key: 'preparing', label: 'Preparing', icon: '👨‍🍳', description: 'Chef is prepping ingredients' },
  { key: 'in_kitchen', label: 'In Kitchen', icon: '🍳', description: 'Cooking in progress' },
  { key: 'baking', label: 'Baking', icon: '🔥', description: 'Pizza in the oven' },
  { key: 'ready', label: 'Ready', icon: '✨', description: 'Your pizza is ready!' },
  { key: 'out_for_delivery', label: 'Out For Delivery', icon: '🛵', description: 'On the way to you' },
  { key: 'delivered', label: 'Delivered', icon: '🎉', description: 'Enjoy your pizza!' },
];

export const PIZZA_CATEGORIES = [
  { id: 'all', label: 'All Pizzas', emoji: '🍕' },
  { id: 'veg', label: 'Vegetarian', emoji: '🥦' },
  { id: 'non-veg', label: 'Non-Veg', emoji: '🍗' },
  { id: 'special', label: 'Chef Special', emoji: '⭐' },
  { id: 'bestseller', label: 'Bestseller', emoji: '🔥' },
];

export const TAX_RATE = 0.05; // 5%
export const DELIVERY_FEE = 40;
export const FREE_DELIVERY_THRESHOLD = 500;
