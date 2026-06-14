import React from 'react';
import { motion } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import useCart from '../../hooks/useCart';
import { formatPrice } from '../../utils/formatPrice';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const itemTotal = (item.price + (item.customization?.extraPrice || 0)) * item.quantity;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="bg-surface rounded-xl p-4 flex gap-4"
    >
      <img
        src={item.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&q=80'}
        alt={item.name}
        className="w-16 h-16 rounded-xl object-cover shrink-0"
        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&q=80'; }}
      />
      <div className="flex-1 min-w-0">
        <h4 className="text-white font-semibold text-sm truncate">{item.name}</h4>
        {item.customization && (
          <p className="text-gray-500 text-xs mt-0.5 truncate">
            {[item.customization.base, item.customization.sauce, item.customization.cheese]
              .filter(Boolean).join(' • ')}
          </p>
        )}
        <div className="flex items-center justify-between mt-2">
          <span className="text-primary font-bold text-sm">{formatPrice(itemTotal)}</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
              className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <FiMinus size={12} />
            </button>
            <span className="text-white font-semibold text-sm w-6 text-center">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
              className="w-6 h-6 rounded-lg bg-primary hover:bg-secondary text-white flex items-center justify-center transition-colors"
            >
              <FiPlus size={12} />
            </button>
          </div>
        </div>
      </div>
      <button
        onClick={() => removeFromCart(item.cartId)}
        className="self-start p-1 text-gray-500 hover:text-red-400 transition-colors shrink-0"
      >
        <FiTrash2 size={16} />
      </button>
    </motion.div>
  );
};

export default CartItem;
