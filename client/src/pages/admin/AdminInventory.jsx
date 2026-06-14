import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiAlertTriangle, FiSearch, FiX } from 'react-icons/fi';
import { AdminSidebar } from './AdminDashboard';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import api from '../../services/api';
import toast from 'react-hot-toast';

const CATEGORIES = ['base', 'sauce', 'cheese', 'vegetable', 'meat', 'other'];

const emptyForm = { itemName: '', category: 'base', quantity: '', unit: 'units', threshold: 20, pricePerUnit: '', supplier: '' };

const AdminInventory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showLowStock, setShowLowStock] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (categoryFilter) params.category = categoryFilter;
      if (search) params.search = search;
      if (showLowStock) params.lowStock = true;
      const { data } = await api.get('/inventory', { params });
      setItems(data.data || []);
    } catch { }
    finally { setLoading(false); }
  }, [search, categoryFilter, showLowStock]);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const openCreate = () => { setEditItem(null); setForm(emptyForm); setIsModalOpen(true); };
  const openEdit = (item) => { setEditItem(item); setForm({ ...item }); setIsModalOpen(true); };

  const handleSave = async () => {
    if (!form.itemName || !form.quantity) { toast.error('Name and quantity are required'); return; }
    setSaving(true);
    try {
      if (editItem) {
        const { data } = await api.put(`/inventory/${editItem._id}`, form);
        setItems((prev) => prev.map((i) => i._id === editItem._id ? data.data : i));
        toast.success('Item updated!');
      } else {
        const { data } = await api.post('/inventory', form);
        setItems((prev) => [...prev, data.data]);
        toast.success('Item added!');
      }
      setIsModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    try {
      await api.delete(`/inventory/${id}`);
      setItems((prev) => prev.filter((i) => i._id !== id));
      toast.success('Item deleted');
    } catch { toast.error('Delete failed'); }
  };

  const lowStockCount = items.filter((i) => i.isLowStock).length;

  return (
    <div className="flex min-h-screen bg-dark">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-display font-black text-white">Inventory</h1>
            <p className="text-gray-400 text-sm mt-1">{items.length} items · {lowStockCount > 0 && <span className="text-red-400">{lowStockCount} low stock</span>}</p>
          </div>
          <Button onClick={openCreate} size="sm">
            <FiPlus size={16} /> Add Item
          </Button>
        </div>

        {/* Low stock alert banner */}
        {lowStockCount > 0 && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 flex items-center gap-3">
            <FiAlertTriangle className="text-red-400 shrink-0" size={20} />
            <p className="text-red-300 text-sm"><strong>{lowStockCount} items</strong> are running low on stock. Consider restocking soon.</p>
            <button onClick={() => setShowLowStock(!showLowStock)}
              className="ml-auto text-xs text-red-400 hover:text-red-300 underline whitespace-nowrap">
              {showLowStock ? 'Show all' : 'Show low stock only'}
            </button>
          </motion.div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <input type="text" placeholder="Search items..." value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-card border border-white/10 text-white placeholder-gray-500 pl-9 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:border-primary w-48" />
          </div>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-card border border-white/10 text-white rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary capitalize">
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Table */}
        {loading ? (
          <div className="space-y-3">{Array(6).fill(0).map((_, i) => <div key={i} className="bg-card h-14 rounded-xl animate-pulse" />)}</div>
        ) : (
          <div className="bg-card rounded-2xl border border-white/5 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  {['Item Name', 'Category', 'Quantity', 'Threshold', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="text-left text-gray-400 font-medium px-5 py-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={6} className="text-center text-gray-500 py-12">No inventory items found</td></tr>
                ) : items.map((item, i) => (
                  <motion.tr key={item._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className="border-b border-white/5 hover:bg-white/2 transition-colors">
                    <td className="px-5 py-3">
                      <p className="text-white font-medium">{item.itemName}</p>
                      {item.supplier && <p className="text-gray-500 text-xs">{item.supplier}</p>}
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs bg-white/10 text-gray-300 px-2.5 py-1 rounded-full capitalize">{item.category}</span>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`font-bold ${item.isLowStock ? 'text-red-400' : 'text-white'}`}>
                        {item.quantity} {item.unit}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-gray-400">{item.threshold} {item.unit}</td>
                    <td className="px-5 py-3">
                      {item.isLowStock ? (
                        <span className="flex items-center gap-1 text-xs text-red-400 bg-red-500/10 px-2.5 py-1 rounded-full w-fit">
                          <FiAlertTriangle size={11} /> Low Stock
                        </span>
                      ) : (
                        <span className="text-xs text-green-400 bg-green-500/10 px-2.5 py-1 rounded-full">✓ OK</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(item)}
                          className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors">
                          <FiEdit2 size={14} />
                        </button>
                        <button onClick={() => handleDelete(item._id)}
                          className="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal */}
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editItem ? 'Edit Item' : 'Add Inventory Item'}>
          <div className="space-y-4">
            <Input label="Item Name" value={form.itemName} onChange={(e) => setForm({ ...form, itemName: e.target.value })} required />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-300 mb-1.5 block">Category <span className="text-primary">*</span></label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-surface border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-primary text-sm capitalize">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <Input label="Unit" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} placeholder="kg / units / liters" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Quantity" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required />
              <Input label="Low Stock Threshold" type="number" value={form.threshold} onChange={(e) => setForm({ ...form, threshold: e.target.value })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Price Per Unit (₹)" type="number" value={form.pricePerUnit} onChange={(e) => setForm({ ...form, pricePerUnit: e.target.value })} />
              <Input label="Supplier" value={form.supplier} onChange={(e) => setForm({ ...form, supplier: e.target.value })} placeholder="Optional" />
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSave} loading={saving} fullWidth>{editItem ? 'Update Item' : 'Add Item'}</Button>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)} fullWidth>Cancel</Button>
            </div>
          </div>
        </Modal>
      </main>
    </div>
  );
};

export default AdminInventory;
