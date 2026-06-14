import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUsers, FiShoppingBag, FiTrendingUp, FiAlertTriangle, FiPackage, FiGrid, FiLogOut } from 'react-icons/fi';
import { MdLocalPizza } from 'react-icons/md';
import useAuth from '../../hooks/useAuth';
import StatsCard from '../../components/admin/StatsCard';
import SalesChart from '../../components/admin/SalesChart';
import api from '../../services/api';
import { formatPrice } from '../../utils/formatPrice';

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const links = [
    { to: '/admin', label: 'Dashboard', icon: FiGrid },
    { to: '/admin/orders', label: 'Orders', icon: FiShoppingBag },
    { to: '/admin/pizzas', label: 'Pizzas', icon: MdLocalPizza },
    { to: '/admin/inventory', label: 'Inventory', icon: FiPackage },
  ];
  return (
    <aside className="w-64 bg-[#0A0A0A] border-r border-white/5 flex flex-col fixed top-0 left-0 h-full z-40">
      <div className="p-6 border-b border-white/5">
        <Link to="/admin" className="flex items-center gap-2 font-display font-black text-xl">
          <span className="text-3xl">🍕</span>
          <span className="text-white">Pizza<span className="text-primary">Hub</span></span>
        </Link>
        <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full mt-1 inline-block">Admin Panel</span>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              location.pathname === to ? 'bg-primary text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}>
            <Icon size={16} /> {label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/5">
        <button onClick={() => { logout(); navigate('/'); }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition-all">
          <FiLogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
};

export { AdminSidebar };

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(({ data }) => setStats(data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex min-h-screen bg-dark">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-display font-black text-white mb-2">Dashboard</h1>
          <p className="text-gray-400 mb-8">Welcome back, Admin! Here's what's happening.</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            {Array(4).fill(0).map((_, i) => (
              <div key={i} className="bg-card rounded-2xl h-32 animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
              <StatsCard title="Total Revenue" value={formatPrice(stats?.totalRevenue || 0)} icon={FiTrendingUp} color="orange" index={0} />
              <StatsCard title="Total Orders" value={stats?.totalOrders || 0} icon={FiShoppingBag} color="blue" index={1} />
              <StatsCard title="Active Orders" value={stats?.activeOrders || 0} icon={MdLocalPizza} color="yellow" subtitle="In progress" index={2} />
              <StatsCard title="Low Stock Items" value={stats?.lowStockItems || 0} icon={FiAlertTriangle} color="red" subtitle="Need restock" index={3} />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
              <div className="xl:col-span-2">
                <SalesChart data={stats?.monthlyRevenue || []} />
              </div>
              {/* Top Pizzas */}
              <div className="bg-card border border-white/5 rounded-2xl p-6">
                <h3 className="text-white font-bold text-lg mb-5">🏆 Top Selling Pizzas</h3>
                <div className="space-y-4">
                  {stats?.topPizzas?.length > 0 ? stats.topPizzas.map((pizza, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-primary font-black text-lg w-6">{i + 1}</span>
                      <div className="flex-1">
                        <p className="text-white text-sm font-medium truncate">{pizza._id}</p>
                        <div className="w-full bg-white/5 rounded-full h-1.5 mt-1">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: `${Math.min(100, (pizza.count / (stats.topPizzas[0]?.count || 1)) * 100)}%` }} />
                        </div>
                      </div>
                      <span className="text-gray-400 text-xs shrink-0">{pizza.count} orders</span>
                    </div>
                  )) : (
                    <p className="text-gray-500 text-sm">No order data yet</p>
                  )}
                </div>
              </div>
            </div>

            {/* Users count */}
            <div className="bg-card border border-white/5 rounded-2xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                <FiUsers size={22} className="text-blue-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Total Customers</p>
                <p className="text-white font-black text-3xl">{stats?.totalUsers || 0}</p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
