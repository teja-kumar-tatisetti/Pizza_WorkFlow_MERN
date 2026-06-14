const Inventory = require('../models/Inventory');

const BASE_INVENTORY_MAP = {
  'thin-crust': 'Thin Crust Base',
  'hand-tossed': 'Hand Tossed Base',
  'pan-pizza': 'Pan Pizza Base',
  'cheese-burst': 'Cheese Burst Base',
  'whole-wheat': 'Whole Wheat Base',
};

const SAUCE_INVENTORY_MAP = {
  tomato: 'Tomato Sauce',
  barbecue: 'Barbecue Sauce',
  'white-sauce': 'White Sauce',
  pesto: 'Pesto Sauce',
  spicy: 'Spicy Sauce',
};

const CHEESE_INVENTORY_MAP = {
  mozzarella: 'Mozzarella Cheese',
  cheddar: 'Cheddar Cheese',
  parmesan: 'Parmesan Cheese',
  mixed: 'Mixed Cheese',
};

const TOPPING_INVENTORY_MAP = {
  onion: 'Onion',
  corn: 'Corn',
  mushroom: 'Mushroom',
  olive: 'Olive',
  capsicum: 'Capsicum',
  jalapeno: 'Jalapeno',
  chicken: 'Chicken',
  pepperoni: 'Pepperoni',
  sausage: 'Sausage',
};

const deductInventoryForOrder = async (items) => {
  for (const item of items) {
    const { customization } = item;
    if (!customization) continue;

    const updates = [];

    if (customization.base) {
      const itemName = BASE_INVENTORY_MAP[customization.base];
      if (itemName) updates.push({ itemName, qty: item.quantity });
    }
    if (customization.sauce) {
      const itemName = SAUCE_INVENTORY_MAP[customization.sauce];
      if (itemName) updates.push({ itemName, qty: item.quantity });
    }
    if (customization.cheese) {
      const itemName = CHEESE_INVENTORY_MAP[customization.cheese];
      if (itemName) updates.push({ itemName, qty: item.quantity });
    }
    if (customization.toppings && customization.toppings.length > 0) {
      for (const topping of customization.toppings) {
        const itemName = TOPPING_INVENTORY_MAP[topping];
        if (itemName) updates.push({ itemName, qty: item.quantity });
      }
    }

    for (const update of updates) {
      const inv = await Inventory.findOne({ itemName: update.itemName });
      if (inv) {
        inv.quantity = Math.max(0, inv.quantity - update.qty);
        inv.isLowStock = inv.quantity <= inv.threshold;
        await inv.save();
      }
    }
  }
};

module.exports = { deductInventoryForOrder };
