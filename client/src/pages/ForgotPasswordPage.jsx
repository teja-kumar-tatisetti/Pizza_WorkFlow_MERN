import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiArrowLeft } from 'react-icons/fi';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import api from '../services/api';
import toast from 'react-hot-toast';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) { toast.error('Please enter your email'); return; }
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setSent(true);
      toast.success('Reset link sent! Check your inbox 📧');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-dark">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-dark to-dark pointer-events-none" />
      <div className="w-full max-w-md relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <Link to="/login" className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-6 transition-colors">
            <FiArrowLeft size={16} /> Back to login
          </Link>

          {sent ? (
            <div className="text-center py-6">
              <div className="text-6xl mb-4">📧</div>
              <h2 className="text-2xl font-bold text-white mb-2">Check your inbox</h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                We've sent a password reset link to <span className="text-primary font-medium">{email}</span>. 
                The link expires in 1 hour.
              </p>
              <Link to="/login" className="block mt-6 text-primary hover:text-secondary font-semibold transition-colors">
                Back to login →
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">🔐</div>
                <h1 className="text-2xl font-bold text-white">Forgot Password?</h1>
                <p className="text-gray-400 text-sm mt-2">No worries! Enter your email and we'll send you a reset link.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <Input label="Email Address" type="email" placeholder="you@example.com" icon={FiMail}
                  value={email} onChange={(e) => setEmail(e.target.value)} required />
                <Button type="submit" loading={loading} fullWidth size="lg">
                  Send Reset Link
                </Button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
