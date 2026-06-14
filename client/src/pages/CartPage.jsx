import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiTag, FiArrowRight, FiShoppingCart } from 'react-icons/fi';
import useCart from '../hooks/useCart';
import { formatPrice } from '../utils/formatPrice';
import { paymentService } from '../services/paymentService';
import toast from 'react-hot-toast';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, subtotal, discount, tax, deliveryFee, totalAmount, setCoupon, coupon } = useCart();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) { toast.error('Enter a coupon code'); return; }
    setCouponLoading(true);
    try {
      const { data } = await paymentService.validateCoupon(couponCode, subtotal);
      setCoupon(data.data);
      toast.success(`🎉 Coupon applied! You save ${formatPrice(data.data.discount)}`);
      setCouponCode('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid coupon');
    } finally {
      setCouponLoading(false);
    }
  };

  const removeCoupon = () => { setCoupon(null); toast.success('Coupon removed'); };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-dark pt-28 flex items-center justify-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="text-9xl mb-6 opacity-20">🍕</div>
          <h2 className="text-3xl font-display font-black text-white mb-3">Your cart is empty</h2>
          <p className="text-gray-400 mb-8">Looks like you haven't added any pizzas yet.</p>
          <Link to="/menu" className="btn-primary text-lg px-10 py-4">Browse Menu →</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-display font-black text-white mb-2">
            Your <span className="gradient-text">Cart</span>
          </h1>
          <p className="text-gray-400 mb-8">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cartItems.map((item, i) => {
                const itemPrice = (item.price + (item.customization?.extraPrice || 0)) * item.quantity;
                return (
                  <motion.div
                    key={item.cartId}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ delay: i * 0.04 }}
                    className="bg-card rounded-2xl p-5 border border-white/5 flex gap-5"
                  >
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80'}
                      alt={item.name}
                      className="w-24 h-24 rounded-xl object-cover shrink-0"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80'; }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="text-white font-bold text-lg leading-tight">{item.name}</h3>
                        <button onClick={() => removeFromCart(item.cartId)}
                          className="text-gray-500 hover:text-red-400 transition-colors p-1 shrink-0">
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                      {item.customization && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {[item.customization.base, item.customization.sauce, item.customization.cheese]
                            .filter(Boolean).map((c) => (
                            <span key={c} className="text-xs bg-white/5 text-gray-400 px-2 py-0.5 rounded-md capitalize">{c.replace('-', ' ')}</span>
                          ))}
                          {item.customization.toppings?.map((t) => (
                            <span key={t} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-md capitalize">{t}</span>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center justify-between mt-3">
                        <p className="text-primary font-black text-xl">{formatPrice(itemPrice)}</p>
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                            className="w-8 h-8 bg-surface hover:bg-white/20 text-white rounded-lg flex items-center justify-center transition-colors border border-white/10">
                            <FiMinus size={14} />
                          </button>
                          <span className="text-white font-bold text-base w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                            className="w-8 h-8 bg-primary hover:bg-secondary text-white rounded-lg flex items-center justify-center transition-colors">
                            <FiPlus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            <button onClick={clearCart} className="text-gray-500 hover:text-red-400 text-sm transition-colors flex items-center gap-1">
              <FiTrash2 size={14} /> Clear all items
            </button>
          </div>

          {/* Order Summary */}
          <div className="space-y-5">
            {/* Coupon */}
            <div className="bg-card rounded-2xl p-5 border border-white/5">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <FiTag className="text-primary" /> Promo Code
              </h3>
              {coupon ? (
                <div className="flex items-center justify-between bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3">
                  <div>
                    <p className="text-green-400 font-bold text-sm">{coupon.code}</p>
                    <p className="text-green-300 text-xs">−{formatPrice(coupon.discount)} saved</p>
                  </div>
                  <button onClick={removeCoupon} className="text-gray-400 hover:text-white text-xs underline">Remove</button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                    className="flex-1 bg-surface border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    disabled={couponLoading}
                    className="bg-primary hover:bg-secondary text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50"
                  >
                    {couponLoading ? '...' : 'Apply'}
                  </button>
                </div>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="bg-card rounded-2xl p-5 border border-white/5">
              <h3 className="text-white font-bold mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount</span>
                    <span>−{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-400">
                  <span>Tax (5%)</span>
                  <span className="text-white">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery Fee</span>
                  <span className={deliveryFee === 0 ? 'text-green-400 font-medium' : 'text-white'}>
                    {deliveryFee === 0 ? '🎉 FREE' : formatPrice(deliveryFee)}
                  </span>
                </div>
                {deliveryFee > 0 && subtotal < 500 && (
                  <p className="text-xs text-gray-500">Add {formatPrice(500 - subtotal)} more for free delivery!</p>
                )}
                <div className="flex justify-between text-white font-black text-xl pt-3 border-t border-white/10">
                  <span>Total</span>
                  <span className="text-primary">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/checkout')}
                className="w-full bg-primary hover:bg-secondary text-white font-bold py-4 rounded-xl mt-5 transition-colors flex items-center justify-center gap-2 text-base"
              >
                Proceed to Checkout <FiArrowRight />
              </motion.button>

              <Link to="/menu" className="block text-center text-gray-500 hover:text-white text-sm mt-3 transition-colors">
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
