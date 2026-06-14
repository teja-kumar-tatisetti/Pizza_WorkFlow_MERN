import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiX } from 'react-icons/fi';
import PizzaCard from '../components/pizza/PizzaCard';
import { PizzaCardSkeleton } from '../components/common/LoadingSkeleton';
import CartDrawer from '../components/cart/CartDrawer';
import { PIZZA_CATEGORIES } from '../utils/constants';
import api from '../services/api';

const FALLBACK_PIZZAS = [
  { _id: '1', name: 'Margherita Classic', description: 'Classic tomato base with fresh mozzarella and basil', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', category: 'veg', basePrice: 249, ratings: { average: 4.8 }, ingredients: ['Tomato', 'Mozzarella', 'Basil'] },
  { _id: '2', name: 'Pepperoni Feast', description: 'Loaded with premium pepperoni on rich tomato sauce', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', category: 'non-veg', basePrice: 349, ratings: { average: 4.9 }, ingredients: ['Pepperoni', 'Tomato', 'Mozzarella'] },
  { _id: '3', name: 'BBQ Chicken', description: 'Smoky BBQ sauce with grilled chicken and cheddar', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', category: 'non-veg', basePrice: 379, ratings: { average: 4.7 }, ingredients: ['Chicken', 'BBQ Sauce', 'Cheddar'] },
  { _id: '4', name: 'Veggie Supreme', description: 'A colorful medley of fresh vegetables on white sauce', image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&q=80', category: 'veg', basePrice: 299, ratings: { average: 4.6 }, ingredients: ['Capsicum', 'Mushroom', 'Corn', 'Olive'] },
  { _id: '5', name: 'Four Cheese', description: 'Mozzarella, cheddar, parmesan and cream cheese blend', image: 'https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?w=400&q=80', category: 'special', basePrice: 399, isFeatured: true, ratings: { average: 4.9 }, ingredients: ['Mozzarella', 'Cheddar', 'Parmesan'] },
  { _id: '6', name: 'Spicy Fiesta', description: 'Jalapeños, spicy chicken, ghost pepper sauce', image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80', category: 'bestseller', basePrice: 359, ratings: { average: 4.5 }, ingredients: ['Chicken', 'Jalapeño', 'Spicy Sauce'] },
  { _id: '7', name: 'Garden Fresh', description: 'Light, fresh veggies on garlic-herb white sauce', image: 'https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?w=400&q=80', category: 'veg', basePrice: 279, ratings: { average: 4.4 }, ingredients: ['Capsicum', 'Corn', 'Onion', 'Olive'] },
  { _id: '8', name: 'Chicken Tikka', description: 'Indian-spiced chicken tikka with tangy tomato base', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80', category: 'bestseller', basePrice: 389, isFeatured: true, ratings: { average: 4.8 }, ingredients: ['Chicken Tikka', 'Tomato', 'Mozzarella'] },
  { _id: '9', name: 'Mushroom Melt', description: 'Wild mushrooms with truffle oil and parmesan', image: 'https://images.unsplash.com/photo-1520201163981-8cc95007dd2a?w=400&q=80', category: 'veg', basePrice: 319, ratings: { average: 4.6 }, ingredients: ['Mushroom', 'Parmesan', 'Truffle Oil'] },
];

const MenuPage = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(t);
  }, [search]);

  const fetchPizzas = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (category !== 'all') params.category = category;
      if (debouncedSearch) params.search = debouncedSearch;
      const { data } = await api.get('/pizzas', { params });
      setPizzas(data.data?.pizzas?.length ? data.data.pizzas : FALLBACK_PIZZAS);
    } catch {
      setPizzas(FALLBACK_PIZZAS);
    } finally {
      setLoading(false);
    }
  }, [category, debouncedSearch]);

  useEffect(() => { fetchPizzas(); }, [fetchPizzas]);

  const filteredFallback = category === 'all'
    ? pizzas
    : pizzas.filter((p) => p.category === category);
  const searched = debouncedSearch
    ? filteredFallback.filter((p) => p.name.toLowerCase().includes(debouncedSearch.toLowerCase()))
    : filteredFallback;

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <CartDrawer />

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-[#1A0800] to-dark section-padding py-12 mb-10 overflow-hidden">
        <div className="absolute inset-0 hero-pattern opacity-20" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Menu</span>
            <h1 className="text-4xl lg:text-5xl font-display font-black text-white mt-2">
              Every Pizza, <span className="gradient-text">Your Way</span>
            </h1>
            <p className="text-gray-400 mt-3 max-w-lg text-lg">
              From classic Margheritas to fiery custom creations — find your perfect slice.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto section-padding">
        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-sm">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search pizzas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-card border border-white/10 text-white placeholder-gray-500 pl-11 pr-10 py-3 rounded-xl focus:outline-none focus:border-primary transition-colors"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                <FiX size={16} />
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {PIZZA_CATEGORIES.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`shrink-0 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  category === cat.id
                    ? 'bg-primary text-white shadow-lg shadow-primary/20'
                    : 'bg-card border border-white/5 text-gray-400 hover:text-white hover:border-white/20'
                }`}
              >
                {cat.emoji} {cat.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Results count */}
        {!loading && (
          <p className="text-gray-500 text-sm mb-6">
            {searched.length} pizza{searched.length !== 1 ? 's' : ''} found
            {debouncedSearch && <span> for "<span className="text-primary">{debouncedSearch}</span>"</span>}
          </p>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(9).fill(0).map((_, i) => <PizzaCardSkeleton key={i} />)}
          </div>
        ) : searched.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <div className="text-8xl mb-4 opacity-20">🍕</div>
            <h3 className="text-white font-bold text-xl mb-2">No pizzas found</h3>
            <p className="text-gray-500">Try a different category or search term</p>
            <button onClick={() => { setSearch(''); setCategory('all'); }}
              className="mt-4 text-primary hover:text-secondary font-medium transition-colors">
              Clear filters
            </button>
          </motion.div>
        ) : (
          <motion.div
            key={`${category}-${debouncedSearch}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {searched.map((pizza, i) => (
              <PizzaCard key={pizza._id} pizza={pizza} index={i} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MenuPage;
