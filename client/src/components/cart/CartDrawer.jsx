import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoClose } from 'react-icons/io5';
import { FiShoppingCart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import useCart from '../../hooks/useCart';
import CartItem from './CartItem';
import { formatPrice } from '../../utils/formatPrice';

const CartDrawer = () => {
  const { cartItems, isCartOpen, setIsCartOpen, subtotal, tax, deliveryFee, totalAmount, discount } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />
          <motion.div
            className="fixed right-0 top-0 h-full w-full max-w-md bg-card z-50 flex flex-col shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <FiShoppingCart className="text-primary" size={22} />
                <h2 className="text-xl font-bold text-white">Your Cart</h2>
                {cartItems.length > 0 && (
                  <span className="bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full font-medium">
                    {cartItems.length} items
                  </span>
                )}
              </div>
              <button onClick={() => setIsCartOpen(false)} className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                <IoClose size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 py-12">
                  <span className="text-7xl opacity-30">🍕</span>
                  <h3 className="text-white font-semibold text-lg">Your cart is empty</h3>
                  <p className="text-gray-500 text-sm text-center">Add some delicious pizzas to get started!</p>
                  <Link
                    to="/menu"
                    onClick={() => setIsCartOpen(false)}
                    className="btn-primary text-sm"
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <CartItem key={item.cartId} item={item} />
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Summary */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-white/10 space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span className="text-white">{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Discount</span>
                      <span>- {formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-400">
                    <span>Tax (5%)</span>
                    <span className="text-white">{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Delivery</span>
                    <span className={deliveryFee === 0 ? 'text-green-400' : 'text-white'}>
                      {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-lg pt-2 border-t border-white/10">
                    <span>Total</span>
                    <span className="text-primary">{formatPrice(totalAmount)}</span>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="block w-full bg-primary hover:bg-secondary text-white text-center font-bold py-4 rounded-xl transition-colors text-sm"
                >
                  Proceed to Checkout →
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
