import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiPackage, FiClock, FiMapPin } from 'react-icons/fi';
import { formatPrice, formatDate } from '../../utils/formatPrice';
import { ORDER_STATUSES } from '../../utils/constants';

const statusColors = {
  order_received: 'bg-blue-500/20 text-blue-400',
  confirmed: 'bg-indigo-500/20 text-indigo-400',
  preparing: 'bg-yellow-500/20 text-yellow-400',
  in_kitchen: 'bg-orange-500/20 text-orange-400',
  baking: 'bg-red-500/20 text-red-400',
  ready: 'bg-green-500/20 text-green-400',
  out_for_delivery: 'bg-purple-500/20 text-purple-400',
  delivered: 'bg-green-600/20 text-green-500',
  cancelled: 'bg-red-600/20 text-red-500',
};

const OrderCard = ({ order, index = 0 }) => {
  const statusInfo = ORDER_STATUSES.find((s) => s.key === order.status);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-card rounded-2xl p-5 border border-white/5 hover:border-primary/20 transition-colors"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FiPackage className="text-primary" size={16} />
            <h3 className="text-white font-bold">#{order.orderNumber}</h3>
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <FiClock size={12} />
            <span>{formatDate(order.createdAt)}</span>
          </div>
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColors[order.status]}`}>
          {statusInfo?.icon} {statusInfo?.label || order.status}
        </span>
      </div>

      <div className="space-y-1 mb-4">
        {order.items?.slice(0, 2).map((item, i) => (
          <div key={i} className="flex items-center justify-between text-sm">
            <span className="text-gray-400">{item.name} × {item.quantity}</span>
            <span className="text-white">{formatPrice(item.price * item.quantity)}</span>
          </div>
        ))}
        {order.items?.length > 2 && (
          <p className="text-gray-500 text-xs">+{order.items.length - 2} more items</p>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-white/10">
        <div>
          <p className="text-xs text-gray-500">Total Amount</p>
          <p className="text-primary font-black text-lg">{formatPrice(order.totalAmount)}</p>
        </div>
        {order.status !== 'delivered' && order.status !== 'cancelled' ? (
          <Link
            to={`/track-order/${order._id}`}
            className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-xl text-sm font-medium transition-colors"
          >
            <FiMapPin size={14} />
            Track Order
          </Link>
        ) : (
          <Link
            to={`/track-order/${order._id}`}
            className="text-gray-400 hover:text-white text-sm underline underline-offset-2 transition-colors"
          >
            View Details
          </Link>
        )}
      </div>
    </motion.div>
  );
};

export default OrderCard;
