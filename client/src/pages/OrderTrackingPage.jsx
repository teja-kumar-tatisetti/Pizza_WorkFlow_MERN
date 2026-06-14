import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiRefreshCw, FiPackage, FiClock } from 'react-icons/fi';
import { orderService } from '../services/orderService';
import OrderTimeline from '../components/order/OrderTimeline';
import { formatPrice, formatDate } from '../utils/formatPrice';

const OrderTrackingPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchOrder = useCallback(async () => {
    try {
      const { data } = await orderService.getById(orderId);
      setOrder(data.data);
      setLastUpdated(new Date());
    } catch {
      // handle error
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    fetchOrder();
    // Poll every 30 seconds for real-time updates
    const interval = setInterval(fetchOrder, 30000);
    return () => clearInterval(interval);
  }, [fetchOrder]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark pt-28 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl animate-bounce mb-4">🍕</div>
          <p className="text-gray-400">Loading your order...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-dark pt-28 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-xl">Order not found</p>
          <Link to="/dashboard" className="text-primary mt-4 block hover:text-secondary">Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  const isDelivered = order.status === 'delivered';
  const isCancelled = order.status === 'cancelled';

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-5xl mx-auto section-padding">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <span className="text-primary text-sm font-semibold tracking-wider uppercase">Live Tracking</span>
              <h1 className="text-3xl font-display font-black text-white mt-1">
                Order <span className="text-primary">#{order.orderNumber}</span>
              </h1>
              <p className="text-gray-400 text-sm mt-1">Placed on {formatDate(order.createdAt)}</p>
            </div>
            <button
              onClick={fetchOrder}
              className="flex items-center gap-2 bg-card border border-white/10 hover:border-primary/40 text-gray-400 hover:text-white px-4 py-2 rounded-xl text-sm transition-all"
            >
              <FiRefreshCw size={14} /> Refresh
            </button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3 bg-card rounded-2xl p-6 border border-white/5"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-lg">Order Status</h2>
              {lastUpdated && (
                <span className="text-xs text-gray-500">Updated {lastUpdated.toLocaleTimeString()}</span>
              )}
            </div>

            {isCancelled ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-3">❌</div>
                <p className="text-red-400 font-bold text-xl">Order Cancelled</p>
                <p className="text-gray-500 text-sm mt-1">This order was cancelled.</p>
              </div>
            ) : isDelivered ? (
              <div className="text-center py-6 mb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring' }}
                  className="text-6xl mb-3"
                >
                  🎉
                </motion.div>
                <p className="text-green-400 font-bold text-xl">Delivered!</p>
                <p className="text-gray-400 text-sm mt-1">Enjoy your pizza! 🍕</p>
              </div>
            ) : (
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2">
                  <FiClock className="text-primary" size={18} />
                  <div>
                    <p className="text-white font-semibold text-sm">Estimated Delivery</p>
                    <p className="text-primary font-bold">~{Math.max(0, Math.round((new Date(order.estimatedDelivery) - new Date()) / 60000))} minutes</p>
                  </div>
                </div>
              </div>
            )}

            <OrderTimeline currentStatus={order.status} />
          </motion.div>

          {/* Order Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* Items */}
            <div className="bg-card rounded-2xl p-5 border border-white/5">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <FiPackage className="text-primary" size={16} /> Items Ordered
              </h3>
              <div className="space-y-3">
                {order.items?.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-xl object-cover"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100&q=80'; }}
                    />
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium">{item.name}</p>
                      <p className="text-gray-500 text-xs">×{item.quantity}</p>
                    </div>
                    <span className="text-white text-sm">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-card rounded-2xl p-5 border border-white/5">
              <h3 className="text-white font-bold mb-3">Delivery To</h3>
              <p className="text-gray-300 font-medium">{order.deliveryAddress?.fullName}</p>
              <p className="text-gray-400 text-sm">{order.deliveryAddress?.address}</p>
              <p className="text-gray-400 text-sm">{order.deliveryAddress?.city}, {order.deliveryAddress?.state} - {order.deliveryAddress?.postalCode}</p>
              <p className="text-gray-400 text-sm">{order.deliveryAddress?.mobile}</p>
            </div>

            {/* Bill */}
            <div className="bg-card rounded-2xl p-5 border border-white/5">
              <h3 className="text-white font-bold mb-3">Bill Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-400"><span>Subtotal</span><span className="text-white">{formatPrice(order.subtotal)}</span></div>
                {order.discount > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>−{formatPrice(order.discount)}</span></div>}
                <div className="flex justify-between text-gray-400"><span>Tax</span><span className="text-white">{formatPrice(order.tax)}</span></div>
                <div className="flex justify-between text-gray-400"><span>Delivery</span><span className="text-white">{order.deliveryFee === 0 ? 'FREE' : formatPrice(order.deliveryFee)}</span></div>
                <div className="flex justify-between text-white font-black text-lg pt-2 border-t border-white/10">
                  <span>Total</span><span className="text-primary">{formatPrice(order.totalAmount)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
