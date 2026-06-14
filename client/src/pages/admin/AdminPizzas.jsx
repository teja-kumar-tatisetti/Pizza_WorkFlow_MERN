import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiStar } from 'react-icons/fi';
import { AdminSidebar } from './AdminDashboard';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { pizzaService } from '../../services/pizzaService';
import { formatPrice } from '../../utils/formatPrice';
import toast from 'react-hot-toast';

const CATEGORIES = ['veg', 'non-veg', 'special', 'bestseller'];
const emptyForm = { name: '', description: '', image: '', category: 'veg', basePrice: '', ingredients: '', isAvailable: true, isFeatured: false };

const AdminPizzas = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editPizza, setEditPizza] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchPizzas = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await pizzaService.getAll({ limit: 50 });
      setPizzas(data.data?.pizzas || []);
    } catch { }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchPizzas(); }, [fetchPizzas]);

  const openCreate = () => { setEditPizza(null); setForm(emptyForm); setIsModalOpen(true); };
  const openEdit = (pizza) => {
    setEditPizza(pizza);
    setForm({ ...pizza, ingredients: pizza.ingredients?.join(', ') || '' });
    setIsModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.basePrice || !form.image) { toast.error('Name, price and image are required'); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        basePrice: Number(form.basePrice),
        ingredients: form.ingredients ? form.ingredients.split(',').map((s) => s.trim()).filter(Boolean) : [],
      };
      if (editPizza) {
        const { data } = await pizzaService.update(editPizza._id, payload);
        setPizzas((prev) => prev.map((p) => p._id === editPizza._id ? data.data : p));
        toast.success('Pizza updated!');
      } else {
        const { data } = await pizzaService.create(payload);
        setPizzas((prev) => [...prev, data.data]);
        toast.success('Pizza added! 🍕');
      }
      setIsModalOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this pizza?')) return;
    try {
      await pizzaService.delete(id);
      setPizzas((prev) => prev.filter((p) => p._id !== id));
      toast.success('Pizza deleted');
    } catch { toast.error('Delete failed'); }
  };

  const toggleAvailability = async (pizza) => {
    try {
      const { data } = await pizzaService.update(pizza._id, { isAvailable: !pizza.isAvailable });
      setPizzas((prev) => prev.map((p) => p._id === pizza._id ? data.data : p));
    } catch { toast.error('Update failed'); }
  };

  return (
    <div className="flex min-h-screen bg-dark">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-black text-white">Pizzas</h1>
            <p className="text-gray-400 text-sm mt-1">{pizzas.length} pizzas in menu</p>
          </div>
          <Button onClick={openCreate} size="sm">
            <FiPlus size={16} /> Add Pizza
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Array(8).fill(0).map((_, i) => <div key={i} className="bg-card rounded-2xl h-72 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {pizzas.map((pizza, i) => (
              <motion.div key={pizza._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`bg-card rounded-2xl overflow-hidden border ${pizza.isAvailable ? 'border-white/5' : 'border-red-500/20 opacity-60'}`}>
                <div className="relative">
                  <img src={pizza.image} alt={pizza.name}
                    className="w-full h-40 object-cover"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&q=80'; }} />
                  <div className="absolute top-2 left-2 flex gap-1">
                    <span className="text-xs bg-black/60 text-white px-2 py-0.5 rounded-full capitalize">{pizza.category}</span>
                    {pizza.isFeatured && <span className="text-xs bg-primary/80 text-white px-2 py-0.5 rounded-full">★ Featured</span>}
                  </div>
                  {!pizza.isAvailable && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-bold text-sm bg-red-500/80 px-3 py-1 rounded-full">Unavailable</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-white font-bold truncate">{pizza.name}</h3>
                  <p className="text-gray-400 text-xs mt-0.5 line-clamp-2">{pizza.description}</p>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-primary font-black">{formatPrice(pizza.basePrice)}</p>
                    <div className="flex items-center gap-1 text-accent text-xs">
                      <FiStar size={11} className="fill-accent" />
                      {pizza.ratings?.average?.toFixed(1) || '4.5'}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => openEdit(pizza)}
                      className="flex-1 flex items-center justify-center gap-1 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg py-2 text-xs transition-colors">
                      <FiEdit2 size={12} /> Edit
                    </button>
                    <button onClick={() => toggleAvailability(pizza)}
                      className={`flex-1 rounded-lg py-2 text-xs transition-colors ${pizza.isAvailable ? 'bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20' : 'bg-green-500/10 text-green-400 hover:bg-green-500/20'}`}>
                      {pizza.isAvailable ? 'Disable' : 'Enable'}
                    </button>
                    <button onClick={() => handleDelete(pizza._id)}
                      className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors">
                      <FiTrash2 size={12} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Modal */}
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editPizza ? 'Edit Pizza' : 'Add New Pizza'} size="lg">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Pizza Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <div>
                <label className="text-sm text-gray-300 mb-1.5 block">Category <span className="text-primary">*</span></label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-surface border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-primary text-sm capitalize">
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <Input label="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })}
              placeholder="https://..." required />
            {form.image && (
              <img src={form.image} alt="Preview" className="w-full h-36 object-cover rounded-xl border border-white/10"
                onError={(e) => { e.target.style.display = 'none'; }} />
            )}
            <div>
              <label className="text-sm text-gray-300 mb-1.5 block">Description <span className="text-primary">*</span></label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={2} placeholder="Describe the pizza..."
                className="w-full bg-surface border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-3 focus:outline-none focus:border-primary text-sm resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Base Price (₹)" type="number" value={form.basePrice}
                onChange={(e) => setForm({ ...form, basePrice: e.target.value })} required />
              <Input label="Ingredients (comma separated)" value={form.ingredients}
                onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
                placeholder="Tomato, Cheese, Basil" />
            </div>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isAvailable}
                  onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
                  className="w-4 h-4 accent-primary" />
                <span className="text-gray-300 text-sm">Available</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                  className="w-4 h-4 accent-primary" />
                <span className="text-gray-300 text-sm">Featured</span>
              </label>
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={handleSave} loading={saving} fullWidth>{editPizza ? 'Update Pizza' : 'Add Pizza 🍕'}</Button>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)} fullWidth>Cancel</Button>
            </div>
          </div>
        </Modal>
      </main>
    </div>
  );
};

export default AdminPizzas;
