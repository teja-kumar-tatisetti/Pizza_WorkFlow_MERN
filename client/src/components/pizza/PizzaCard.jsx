import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiShoppingCart, FiEdit3 } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import useCart from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';
import toast from 'react-hot-toast';

const PizzaCard = ({ pizza, index = 0 }) => {
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart({
      pizzaId: pizza._id,
      name: pizza.name,
      image: pizza.image,
      price: pizza.basePrice,
      customization: null,
    });
    toast.success(`${pizza.name} added to cart! 🍕`, { duration: 2000 });
    setIsCartOpen(true);
  };

  const handleCustomize = (e) => {
    e.stopPropagation();
    navigate(`/customize/${pizza._id}`);
  };

  const getCategoryBadge = (category) => {
    const badges = {
      veg: { label: '🥦 Veg', className: 'bg-green-500/20 text-green-400' },
      'non-veg': { label: '🍗 Non-Veg', className: 'bg-red-500/20 text-red-400' },
      special: { label: '⭐ Special', className: 'bg-yellow-500/20 text-yellow-400' },
      bestseller: { label: '🔥 Bestseller', className: 'bg-orange-500/20 text-orange-400' },
    };
    return badges[category] || badges.veg;
  };

  const badge = getCategoryBadge(pizza.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="bg-card rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-primary/10 transition-all duration-300 border border-white/5 hover:border-primary/20"
      onClick={handleCustomize}
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={pizza.image}
          alt={pizza.name}
          className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badge.className}`}>
            {badge.label}
          </span>
        </div>
        {pizza.isFeatured && (
          <div className="absolute top-3 right-3">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/80 text-white">
              Featured
            </span>
          </div>
        )}
        {/* Quick Add Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <motion.button
            onClick={handleCustomize}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 border border-white/20"
          >
            <FiEdit3 size={14} /> Customize
          </motion.button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-white font-bold text-lg leading-tight line-clamp-1">{pizza.name}</h3>
          <div className="flex items-center gap-1 text-accent shrink-0">
            <FiStar size={14} className="fill-accent" />
            <span className="text-sm font-medium">{pizza.ratings?.average?.toFixed(1) || '4.5'}</span>
          </div>
        </div>

        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">{pizza.description}</p>

        {pizza.ingredients && pizza.ingredients.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {pizza.ingredients.slice(0, 3).map((ing) => (
              <span key={ing} className="text-xs bg-white/5 text-gray-400 px-2 py-0.5 rounded-md">
                {ing}
              </span>
            ))}
            {pizza.ingredients.length > 3 && (
              <span className="text-xs bg-white/5 text-gray-400 px-2 py-0.5 rounded-md">
                +{pizza.ingredients.length - 3} more
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 mb-0.5">Starting from</p>
            <p className="text-2xl font-black text-primary">{formatPrice(pizza.basePrice)}</p>
          </div>
          <motion.button
            onClick={handleAddToCart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-primary hover:bg-secondary text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-primary/30"
          >
            <FiShoppingCart size={16} />
            Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default PizzaCard;
