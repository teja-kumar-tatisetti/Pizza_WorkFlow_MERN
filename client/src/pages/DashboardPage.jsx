import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiPackage, FiMapPin, FiEdit2, FiSave, FiX } from 'react-icons/fi';
import useAuth from '../hooks/useAuth';
import { orderService } from '../services/orderService';
import OrderCard from '../components/order/OrderCard';
import { OrderCardSkeleton } from '../components/common/LoadingSkeleton';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import api from '../services/api';
import { formatDate } from '../utils/formatPrice';
import toast from 'react-hot-toast';

const tabs = [
  { id: 'profile', label: 'Profile', icon: FiUser },
  { id: 'orders', label: 'My Orders', icon: FiPackage },
  { id: 'addresses', label: 'Addresses', icon: FiMapPin },
];

const DashboardPage = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (activeTab === 'orders' && orders.length === 0) {
      setOrdersLoading(true);
      orderService.getMyOrders()
        .then(({ data }) => setOrders(data.data || []))
        .catch(() => {})
        .finally(() => setOrdersLoading(false));
    }
  }, [activeTab]);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const { data } = await api.put('/auth/profile', profileForm);
      updateUser(data.data);
      setEditing(false);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-6xl mx-auto section-padding">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white font-display font-black text-2xl shadow-xl shadow-primary/20">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-display font-black text-white">{user?.name}</h1>
              <p className="text-gray-400 text-sm">{user?.email}</p>
              <span className="text-xs bg-primary/20 text-primary px-2.5 py-0.5 rounded-full font-medium mt-1 inline-block">
                {user?.role === 'admin' ? '👑 Admin' : '🍕 Pizza Lover'}
              </span>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="bg-card rounded-2xl p-3 border border-white/5">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeTab === tab.id ? 'bg-primary text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon size={16} /> {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card rounded-2xl p-6 border border-white/5">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white font-bold text-xl">Profile Information</h2>
                  {!editing ? (
                    <button onClick={() => setEditing(true)}
                      className="flex items-center gap-2 text-gray-400 hover:text-white text-sm bg-surface px-3 py-2 rounded-xl transition-all border border-white/10">
                      <FiEdit2 size={14} /> Edit
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => setEditing(false)} className="p-2 rounded-xl bg-surface text-gray-400 hover:text-white transition-colors">
                        <FiX size={16} />
                      </button>
                    </div>
                  )}
                </div>

                {editing ? (
                  <div className="space-y-4">
                    <Input label="Full Name" value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} />
                    <Input label="Phone Number" value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} />
                    <Button onClick={handleSaveProfile} loading={saving}>
                      <FiSave size={16} /> Save Changes
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {[
                      { label: 'Full Name', value: user?.name },
                      { label: 'Email', value: user?.email },
                      { label: 'Phone', value: user?.phone || 'Not set' },
                      { label: 'Member Since', value: user?.createdAt ? formatDate(user.createdAt) : 'N/A' },
                      { label: 'Account Status', value: user?.isVerified ? '✅ Verified' : '⚠️ Unverified' },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex items-start justify-between py-3 border-b border-white/5 last:border-0">
                        <span className="text-gray-400 text-sm">{label}</span>
                        <span className="text-white text-sm font-medium text-right max-w-[60%]">{value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-white font-bold text-xl mb-5">My Orders</h2>
                {ordersLoading ? (
                  <div className="space-y-4">
                    {Array(3).fill(0).map((_, i) => <OrderCardSkeleton key={i} />)}
                  </div>
                ) : orders.length === 0 ? (
                  <div className="bg-card rounded-2xl p-12 border border-white/5 text-center">
                    <div className="text-6xl mb-4 opacity-20">📦</div>
                    <p className="text-white font-bold text-xl mb-2">No orders yet</p>
                    <p className="text-gray-400 mb-6">Start ordering your favorite pizzas!</p>
                    <a href="/menu" className="btn-primary inline-block">Browse Menu</a>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order, i) => <OrderCard key={order._id} order={order} index={i} />)}
                  </div>
                )}
              </motion.div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="text-white font-bold text-xl mb-5">Saved Addresses</h2>
                {user?.addresses?.length > 0 ? (
                  <div className="space-y-4">
                    {user.addresses.map((addr, i) => (
                      <div key={i} className={`bg-card rounded-2xl p-5 border ${addr.isDefault ? 'border-primary/40' : 'border-white/5'}`}>
                        {addr.isDefault && (
                          <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full font-medium mb-2 inline-block">Default</span>
                        )}
                        <p className="text-white font-semibold">{addr.fullName}</p>
                        <p className="text-gray-400 text-sm">{addr.address}, {addr.city}, {addr.state} - {addr.postalCode}</p>
                        <p className="text-gray-500 text-sm">{addr.mobile}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-card rounded-2xl p-12 border border-white/5 text-center">
                    <div className="text-6xl mb-4 opacity-20">📍</div>
                    <p className="text-white font-bold text-xl mb-2">No saved addresses</p>
                    <p className="text-gray-400">Addresses you use at checkout will appear here.</p>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
