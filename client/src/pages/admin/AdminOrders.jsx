import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiRefreshCw, FiSearch } from 'react-icons/fi';
import { AdminSidebar } from './AdminDashboard';
import { orderService } from '../../services/orderService';
import { formatPrice, formatDate } from '../../utils/formatPrice';
import { ORDER_STATUSES } from '../../utils/constants';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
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

const ALL_STATUSES = [...ORDER_STATUSES.map((s) => s.key), 'cancelled'];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params = statusFilter ? { status: statusFilter } : {};
      const { data } = await orderService.getAll(params);
      setOrders(data.data?.orders || []);
    } catch { }
    finally { setLoading(false); }
  }, [statusFilter]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      await orderService.updateStatus(orderId, newStatus);
      setOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, status: newStatus } : o));
      toast.success('Status updated!');
    } catch { toast.error('Update failed'); }
    finally { setUpdatingId(null); }
  };

  const filtered = search
    ? orders.filter((o) => o.orderNumber?.toLowerCase().includes(search.toLowerCase()) || o.user?.name?.toLowerCase().includes(search.toLowerCase()))
    : orders;

  return (
    <div className="flex min-h-screen bg-dark">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-display font-black text-white">Orders</h1>
            <p className="text-gray-400 text-sm mt-1">{filtered.length} orders</p>
          </div>
          <button onClick={fetchOrders} className="flex items-center gap-2 bg-card border border-white/10 hover:border-primary/40 text-gray-400 hover:text-white px-4 py-2 rounded-xl text-sm transition-all">
            <FiRefreshCw size={14} /> Refresh
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input type="text" placeholder="Search orders..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-card border border-white/10 text-white placeholder-gray-500 pl-9 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:border-primary transition-colors w-48" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-card border border-white/10 text-white rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary">
            <option value="">All Statuses</option>
            {ALL_STATUSES.map((s) => (
              <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        {loading ? (
          <div className="space-y-3">
            {Array(5).fill(0).map((_, i) => <div key={i} className="bg-card rounded-xl h-20 animate-pulse" />)}
          </div>
        ) : (
          <div className="bg-card rounded-2xl border border-white/5 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left text-gray-400 font-medium px-5 py-4">Order</th>
                    <th className="text-left text-gray-400 font-medium px-5 py-4">Customer</th>
                    <th className="text-left text-gray-400 font-medium px-5 py-4">Items</th>
                    <th className="text-left text-gray-400 font-medium px-5 py-4">Total</th>
                    <th className="text-left text-gray-400 font-medium px-5 py-4">Date</th>
                    <th className="text-left text-gray-400 font-medium px-5 py-4">Status</th>
                    <th className="text-left text-gray-400 font-medium px-5 py-4">Update</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={7} className="text-center text-gray-500 py-12">No orders found</td></tr>
                  ) : filtered.map((order, i) => (
                    <motion.tr key={order._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-white/5 hover:bg-white/2 transition-colors">
                      <td className="px-5 py-4">
                        <p className="text-white font-bold">#{order.orderNumber}</p>
                        <p className="text-gray-500 text-xs">{order.paymentStatus}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-white">{order.user?.name || 'N/A'}</p>
                        <p className="text-gray-500 text-xs">{order.user?.email}</p>
                      </td>
                      <td className="px-5 py-4 text-gray-400">{order.items?.length} item(s)</td>
                      <td className="px-5 py-4 text-primary font-bold">{formatPrice(order.totalAmount)}</td>
                      <td className="px-5 py-4 text-gray-400 text-xs">{formatDate(order.createdAt)}</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLORS[order.status] || 'bg-gray-500/20 text-gray-400'}`}>
                          {order.status?.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        {order.status !== 'delivered' && order.status !== 'cancelled' && (
                          <select
                            value={order.status}
                            disabled={updatingId === order._id}
                            onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                            className="bg-surface border border-white/10 text-white rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-primary disabled:opacity-50"
                          >
                            {ORDER_STATUSES.map((s) => (
                              <option key={s.key} value={s.key}>{s.label}</option>
                            ))}
                            <option value="cancelled">Cancelled</option>
                          </select>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminOrders;
