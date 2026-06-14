require('dotenv').config();
const mongoose = require('mongoose');

const User = require('./models/User');
const Pizza = require('./models/Pizza');
const Inventory = require('./models/Inventory');
const Coupon = require('./models/Coupon');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB connected');
};

const pizzas = [
  { name: 'Margherita Classic', description: 'Classic tomato base with fresh mozzarella, basil, and a drizzle of olive oil', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80', category: 'veg', basePrice: 249, ingredients: ['Tomato', 'Mozzarella', 'Basil', 'Olive Oil'], isFeatured: true, isAvailable: true, ratings: { average: 4.8, count: 120 } },
  { name: 'Pepperoni Feast', description: 'Loaded with premium pepperoni slices on a rich tomato sauce with extra cheese', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80', category: 'non-veg', basePrice: 349, ingredients: ['Pepperoni', 'Tomato', 'Mozzarella', 'Oregano'], isFeatured: true, isAvailable: true, ratings: { average: 4.9, count: 200 } },
  { name: 'BBQ Chicken', description: 'Smoky BBQ sauce with grilled chicken, caramelized onions, and cheddar cheese', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80', category: 'non-veg', basePrice: 379, ingredients: ['Chicken', 'BBQ Sauce', 'Cheddar', 'Onion'], isFeatured: true, isAvailable: true, ratings: { average: 4.7, count: 95 } },
  { name: 'Veggie Supreme', description: 'A colorful medley of fresh vegetables on garlic white sauce with mixed cheese', image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=600&q=80', category: 'veg', basePrice: 299, ingredients: ['Capsicum', 'Mushroom', 'Corn', 'Olive', 'Onion'], isFeatured: true, isAvailable: true, ratings: { average: 4.6, count: 78 } },
  { name: 'Four Cheese', description: 'An indulgent blend of mozzarella, cheddar, parmesan, and cream cheese', image: 'https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?w=600&q=80', category: 'special', basePrice: 399, ingredients: ['Mozzarella', 'Cheddar', 'Parmesan', 'Cream Cheese'], isFeatured: true, isAvailable: true, ratings: { average: 4.9, count: 150 } },
  { name: 'Spicy Fiesta', description: 'Fiery jalapeños, spicy chicken, ghost pepper sauce — not for the faint-hearted!', image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&q=80', category: 'bestseller', basePrice: 359, ingredients: ['Chicken', 'Jalapeño', 'Spicy Sauce', 'Mozzarella'], isFeatured: true, isAvailable: true, ratings: { average: 4.5, count: 88 } },
  { name: 'Garden Fresh', description: 'Light, fresh veggies on garlic-herb white sauce', image: 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=600&q=80', category: 'veg', basePrice: 279, ingredients: ['Capsicum', 'Corn', 'Onion', 'Olive', 'Tomato'], isFeatured: false, isAvailable: true, ratings: { average: 4.4, count: 62 } },
  { name: 'Chicken Tikka', description: 'Indian-spiced chicken tikka with tangy tomato base', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&q=80', category: 'bestseller', basePrice: 389, ingredients: ['Chicken Tikka', 'Tomato', 'Mozzarella', 'Capsicum'], isFeatured: true, isAvailable: true, ratings: { average: 4.8, count: 180 } },
  { name: 'Mushroom Melt', description: 'Wild mushrooms with truffle oil and parmesan cheese', image: 'https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?w=600&q=80', category: 'special', basePrice: 319, ingredients: ['Mushroom', 'Parmesan', 'Truffle Oil', 'Mozzarella'], isFeatured: false, isAvailable: true, ratings: { average: 4.6, count: 70 } },
];

const inventory = [
  // Bases
  { itemName: 'Thin Crust Base', category: 'base', quantity: 100, unit: 'units', threshold: 20 },
  { itemName: 'Hand Tossed Base', category: 'base', quantity: 80, unit: 'units', threshold: 20 },
  { itemName: 'Pan Pizza Base', category: 'base', quantity: 60, unit: 'units', threshold: 15 },
  { itemName: 'Cheese Burst Base', category: 'base', quantity: 40, unit: 'units', threshold: 10 },
  { itemName: 'Whole Wheat Base', category: 'base', quantity: 30, unit: 'units', threshold: 10 },
  // Sauces
  { itemName: 'Tomato Sauce', category: 'sauce', quantity: 50, unit: 'liters', threshold: 10 },
  { itemName: 'Barbecue Sauce', category: 'sauce', quantity: 25, unit: 'liters', threshold: 5 },
  { itemName: 'White Sauce', category: 'sauce', quantity: 20, unit: 'liters', threshold: 5 },
  { itemName: 'Pesto Sauce', category: 'sauce', quantity: 15, unit: 'liters', threshold: 5 },
  { itemName: 'Spicy Sauce', category: 'sauce', quantity: 18, unit: 'liters', threshold: 5 },
  // Cheeses
  { itemName: 'Mozzarella Cheese', category: 'cheese', quantity: 50, unit: 'kg', threshold: 10 },
  { itemName: 'Cheddar Cheese', category: 'cheese', quantity: 25, unit: 'kg', threshold: 8 },
  { itemName: 'Parmesan Cheese', category: 'cheese', quantity: 15, unit: 'kg', threshold: 5 },
  { itemName: 'Mixed Cheese', category: 'cheese', quantity: 30, unit: 'kg', threshold: 8 },
  // Vegetables
  { itemName: 'Onion', category: 'vegetable', quantity: 20, unit: 'kg', threshold: 5 },
  { itemName: 'Corn', category: 'vegetable', quantity: 15, unit: 'kg', threshold: 5 },
  { itemName: 'Mushroom', category: 'vegetable', quantity: 12, unit: 'kg', threshold: 5 },
  { itemName: 'Olive', category: 'vegetable', quantity: 8, unit: 'kg', threshold: 3 },
  { itemName: 'Capsicum', category: 'vegetable', quantity: 18, unit: 'kg', threshold: 5 },
  { itemName: 'Jalapeno', category: 'vegetable', quantity: 5, unit: 'kg', threshold: 3 },
  // Meats
  { itemName: 'Chicken', category: 'meat', quantity: 30, unit: 'kg', threshold: 10 },
  { itemName: 'Pepperoni', category: 'meat', quantity: 15, unit: 'kg', threshold: 5 },
  { itemName: 'Sausage', category: 'meat', quantity: 10, unit: 'kg', threshold: 5 },
];

const coupons = [
  { code: 'WELCOME20', discountType: 'percentage', discountValue: 20, minOrderAmount: 200, maxDiscount: 200, usageLimit: 1000, expiryDate: new Date('2026-12-31'), isActive: true },
  { code: 'FLAT50', discountType: 'flat', discountValue: 50, minOrderAmount: 300, maxDiscount: 50, usageLimit: 500, expiryDate: new Date('2026-12-31'), isActive: true },
  { code: 'PIZZA100', discountType: 'flat', discountValue: 100, minOrderAmount: 500, maxDiscount: 100, usageLimit: 200, expiryDate: new Date('2026-12-31'), isActive: true },
  { code: 'CHEESY30', discountType: 'percentage', discountValue: 30, minOrderAmount: 400, maxDiscount: 300, usageLimit: 100, expiryDate: new Date('2026-12-31'), isActive: true },
];

const seed = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Pizza.deleteMany({}),
      Inventory.deleteMany({}),
      Coupon.deleteMany({}),
    ]);
    console.log('🗑️  Cleared existing data');

    // Create Admin
    // NOTE: Do NOT pre-hash passwords here — the User model's pre-save hook
    // hashes the password automatically. Pre-hashing would double-hash it.
    await User.create({
      name: 'Admin User',
      email: 'admin@pizzahub.com',
      password: 'admin123',
      role: 'admin',
      isVerified: true,
    });

    // Create Demo User
    await User.create({
      name: 'Demo User',
      email: 'user@test.com',
      password: 'user1234',
      role: 'user',
      isVerified: true,
      phone: '9876543210',
    });

    console.log('👤 Users created (admin@pizzahub.com / admin123)');

    // Create Pizzas
    await Pizza.insertMany(pizzas);
    console.log(`🍕 ${pizzas.length} pizzas seeded`);

    // Create Inventory
    await Inventory.insertMany(inventory);
    console.log(`📦 ${inventory.length} inventory items seeded`);

    // Create Coupons
    await Coupon.insertMany(coupons);
    console.log(`🏷️  ${coupons.length} coupons seeded (WELCOME20, FLAT50, PIZZA100, CHEESY30)`);

    console.log('\n✅ Database seeded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔑 Admin Login: admin@pizzahub.com / admin123');
    console.log('🔑 User Login:  user@test.com / user1234');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
