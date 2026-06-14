import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import PizzaCard from '../pizza/PizzaCard';
import { PizzaCardSkeleton } from '../common/LoadingSkeleton';
import api from '../../services/api';

const FALLBACK_PIZZAS = [
  { _id: '1', name: 'Margherita Classic', description: 'Classic tomato base with fresh mozzarella, basil, and a drizzle of olive oil', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', category: 'veg', basePrice: 249, isFeatured: true, ratings: { average: 4.8, count: 120 }, ingredients: ['Tomato', 'Mozzarella', 'Basil', 'Olive Oil'] },
  { _id: '2', name: 'Pepperoni Feast', description: 'Loaded with premium pepperoni slices on a rich tomato sauce with extra cheese', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', category: 'non-veg', basePrice: 349, isFeatured: true, ratings: { average: 4.9, count: 200 }, ingredients: ['Pepperoni', 'Tomato', 'Mozzarella', 'Oregano'] },
  { _id: '3', name: 'BBQ Chicken', description: 'Smoky BBQ sauce with grilled chicken, caramelized onions, and cheddar cheese', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', category: 'non-veg', basePrice: 379, isFeatured: true, ratings: { average: 4.7, count: 95 }, ingredients: ['Chicken', 'BBQ Sauce', 'Cheddar', 'Onion'] },
  { _id: '4', name: 'Veggie Supreme', description: 'A colorful medley of fresh vegetables on garlic white sauce with mixed cheese', image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&q=80', category: 'veg', basePrice: 299, isFeatured: true, ratings: { average: 4.6, count: 78 }, ingredients: ['Capsicum', 'Mushroom', 'Corn', 'Olive', 'Onion'] },
  { _id: '5', name: 'Four Cheese', description: 'An indulgent blend of mozzarella, cheddar, parmesan, and cream cheese', image: 'https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?w=400&q=80', category: 'special', basePrice: 399, isFeatured: true, ratings: { average: 4.9, count: 150 }, ingredients: ['Mozzarella', 'Cheddar', 'Parmesan', 'Cream Cheese'] },
  { _id: '6', name: 'Spicy Fiesta', description: 'Fiery jalapeños, spicy chicken, ghost pepper sauce — not for the faint-hearted!', image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80', category: 'bestseller', basePrice: 359, isFeatured: true, ratings: { average: 4.5, count: 88 }, ingredients: ['Chicken', 'Jalapeño', 'Spicy Sauce', 'Mozzarella'] },
];

const tabs = [
  { id: 'featured', label: '⭐ Featured', filter: null },
  { id: 'bestseller', label: '🔥 Bestsellers', filter: 'bestseller' },
  { id: 'veg', label: '🥦 Veg', filter: 'veg' },
  { id: 'non-veg', label: '🍗 Non-Veg', filter: 'non-veg' },
];

const FeaturedPizzas = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('featured');

  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        const { data } = await api.get('/pizzas/featured');
        setPizzas(data.data?.length ? data.data : FALLBACK_PIZZAS);
      } catch {
        setPizzas(FALLBACK_PIZZAS);
      } finally {
        setLoading(false);
      }
    };
    fetchPizzas();
  }, []);

  const filtered = activeTab === 'featured'
    ? pizzas
    : pizzas.filter((p) => p.category === tabs.find((t) => t.id === activeTab)?.filter);

  const displayed = filtered.length ? filtered : pizzas;

  return (
    <section className="py-20 section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">Our Menu</span>
            <h2 className="text-4xl lg:text-5xl font-display font-black text-white mt-2">
              Fan Favorite <span className="gradient-text">Pizzas</span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-md">
              Handcrafted with love and the finest ingredients. Every bite tells a story.
            </p>
          </motion.div>

          <Link
            to="/menu"
            className="flex items-center gap-2 text-primary hover:text-secondary font-semibold transition-colors shrink-0 group"
          >
            View Full Menu
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'bg-card text-gray-400 hover:text-white border border-white/5'
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => <PizzaCardSkeleton key={i} />)}
          </div>
        ) : (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayed.map((pizza, i) => (
              <PizzaCard key={pizza._id} pizza={pizza} index={i} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FeaturedPizzas;
