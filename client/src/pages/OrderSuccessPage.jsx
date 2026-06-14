import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPackage, FiMapPin, FiHome } from 'react-icons/fi';
import { orderService } from '../services/orderService';
import { formatPrice, formatDate } from '../utils/formatPrice';

const OrderSuccessPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (orderId) {
      orderService.getById(orderId).then(({ data }) => setOrder(data.data)).catch(() => {});
    }
  }, [orderId]);

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16 flex items-center justify-center">
      <div className="max-w-lg w-full mx-auto section-padding text-center">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 15, stiffness: 200 }}
          className="mb-8"
        >
          <div className="w-28 h-28 bg-green-500/20 border-4 border-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <motion.span
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: 'spring' }}
              className="text-6xl"
            >
              🎉
            </motion.span>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h1 className="text-4xl font-display font-black text-white mb-2">Order Confirmed!</h1>
            <p className="text-gray-400 text-lg">Your pizza is on its way! 🍕</p>
          </motion.div>
        </motion.div>

        {/* Order Details */}
        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card rounded-2xl p-6 border border-white/10 mb-6 text-left"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-gray-400 text-xs">Order Number</p>
                <p className="text-white font-bold text-xl">#{order.orderNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-xs">Total</p>
                <p className="text-primary font-black text-2xl">{formatPrice(order.totalAmount)}</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {order.items?.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-gray-400">{item.name} ×{item.quantity}</span>
                  <span className="text-white">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
              <div className="flex items-center gap-2 text-primary mb-1">
                <FiPackage size={16} />
                <span className="font-semibold text-sm">Estimated Delivery</span>
              </div>
              <p className="text-white font-bold">45 minutes</p>
              <p className="text-gray-400 text-xs mt-0.5">{order.deliveryAddress?.address}, {order.deliveryAddress?.city}</p>
            </div>
          </motion.div>
        )}

        {/* Floating pizza animation */}
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="text-7xl mb-6 block"
        >
          🍕
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {orderId && (
            <Link to={`/track-order/${orderId}`}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white font-bold px-8 py-4 rounded-xl transition-colors">
              <FiMapPin size={18} /> Track Your Order
            </Link>
          )}
          <Link to="/"
            className="flex items-center justify-center gap-2 bg-surface hover:bg-card border border-white/10 text-white font-bold px-8 py-4 rounded-xl transition-colors">
            <FiHome size={18} /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
