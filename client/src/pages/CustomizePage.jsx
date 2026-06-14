import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiShoppingCart, FiMinus, FiPlus } from 'react-icons/fi';
import PizzaCustomizer from '../components/pizza/PizzaCustomizer';
import PizzaPreview from '../components/pizza/PizzaPreview';
import Button from '../components/common/Button';
import CartDrawer from '../components/cart/CartDrawer';
import useCart from '../hooks/useCart';
import api from '../services/api';
import { PIZZA_BASES, PIZZA_SAUCES, PIZZA_CHEESES, PIZZA_TOPPINGS_VEG, PIZZA_TOPPINGS_NONVEG } from '../utils/constants';
import { formatPrice } from '../utils/formatPrice';
import toast from 'react-hot-toast';

const ALL_TOPPINGS = [...PIZZA_TOPPINGS_VEG, ...PIZZA_TOPPINGS_NONVEG];

const DEFAULT_CUSTOMIZATION = {
  base: 'thin-crust',
  sauce: 'tomato',
  cheese: 'mozzarella',
  toppings: [],
};

const DEMO_PIZZA = {
  _id: 'custom',
  name: 'Custom Pizza',
  description: 'Your own creation',
  image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
  basePrice: 199,
  category: 'veg',
};

const CustomizePage = () => {
  const { pizzaId } = useParams();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(!!pizzaId);
  const [customization, setCustomization] = useState(DEFAULT_CUSTOMIZATION);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!pizzaId) { setPizza(DEMO_PIZZA); return; }
    const fetchPizza = async () => {
      try {
        const { data } = await api.get(`/pizzas/${pizzaId}`);
        setPizza(data.data || DEMO_PIZZA);
      } catch {
        setPizza(DEMO_PIZZA);
      } finally {
        setLoading(false);
      }
    };
    fetchPizza();
  }, [pizzaId]);

  const extraPrice = useMemo(() => {
    const b = PIZZA_BASES.find((x) => x.id === customization.base)?.price || 0;
    const s = PIZZA_SAUCES.find((x) => x.id === customization.sauce)?.price || 0;
    const c = PIZZA_CHEESES.find((x) => x.id === customization.cheese)?.price || 0;
    const t = customization.toppings.reduce((sum, id) => {
      return sum + (ALL_TOPPINGS.find((x) => x.id === id)?.price || 0);
    }, 0);
    return b + s + c + t;
  }, [customization]);

  const unitPrice = (pizza?.basePrice || 0) + extraPrice;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    if (!pizza) return;
    // Add once per unit; repeat `quantity` times to respect the selected quantity
    for (let i = 0; i < quantity; i++) {
      addToCart({
        pizzaId: pizza._id,
        name: pizza.name,
        image: pizza.image,
        price: unitPrice,
        customization: { ...customization, extraPrice },
      });
    }
    toast.success(`${pizza.name} ×${quantity} added to cart! 🍕`);
    setIsCartOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl animate-bounce mb-4">🍕</div>
          <p className="text-gray-400">Loading pizza...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <CartDrawer />

      {/* Header */}
      <div className="max-w-7xl mx-auto section-padding mb-8">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors text-sm">
          <FiArrowLeft size={16} /> Back
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">Build Your Pizza</span>
          <h1 className="text-3xl lg:text-4xl font-display font-black text-white mt-1">
            Customize <span className="gradient-text">{pizza?.name}</span>
          </h1>
          <p className="text-gray-400 mt-2">Build it exactly how you like it — step by step.</p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Customizer (Steps) */}
          <div className="lg:col-span-2">
            <PizzaCustomizer customization={customization} onChange={setCustomization} />
          </div>

          {/* Right Panel: Preview + Price + CTA */}
          <div className="space-y-5">
            {/* Preview */}
            <PizzaPreview pizza={pizza} customization={customization} />

            {/* Quantity */}
            <div className="bg-card rounded-2xl p-5 border border-white/5">
              <p className="text-white font-semibold mb-3">Quantity</p>
              <div className="flex items-center gap-4">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 bg-surface hover:bg-primary text-white rounded-xl flex items-center justify-center transition-colors border border-white/10">
                  <FiMinus size={16} />
                </button>
                <span className="text-white font-bold text-xl w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 bg-primary hover:bg-secondary text-white rounded-xl flex items-center justify-center transition-colors">
                  <FiPlus size={16} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <motion.div className="bg-card rounded-2xl p-5 border border-white/5">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400 text-sm">Total ({quantity} pizza{quantity > 1 ? 's' : ''})</span>
                <span className="text-primary font-black text-2xl">{formatPrice(totalPrice)}</span>
              </div>
              <Button onClick={handleAddToCart} fullWidth size="lg">
                <FiShoppingCart size={18} />
                Add to Cart — {formatPrice(totalPrice)}
              </Button>
              <button
                onClick={() => { handleAddToCart(); navigate('/checkout'); }}
                className="w-full mt-3 text-sm text-gray-400 hover:text-white transition-colors text-center"
              >
                Or Buy Now →
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizePage;
