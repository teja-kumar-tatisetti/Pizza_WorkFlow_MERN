import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import toast from 'react-hot-toast';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('🍕 You\'re subscribed! Get ready for hot deals!');
      setEmail('');
    }
  };

  return (
    <footer className="bg-card border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-2">
              <span className="text-4xl">🍕</span>
              <span className="font-display font-black text-2xl">
                <span className="text-white">Pizza</span>
                <span className="text-primary">Hub</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Crafting perfect pizzas with fresh ingredients and delivering happiness to your doorstep since 2020.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebook, href: '#', color: 'hover:text-blue-400' },
                { icon: FaInstagram, href: '#', color: 'hover:text-pink-400' },
                { icon: FaTwitter, href: '#', color: 'hover:text-sky-400' },
                { icon: FaYoutube, href: '#', color: 'hover:text-red-500' },
              ].map(({ icon: Icon, href, color }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  className={`w-9 h-9 rounded-lg bg-surface flex items-center justify-center text-gray-400 ${color} transition-colors duration-200`}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-5 text-lg">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Our Menu' },
                { to: '/customize', label: 'Build Your Pizza' },
                { to: '/dashboard', label: 'My Account' },
                { to: '/track-order', label: 'Track Order' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-gray-400 hover:text-primary transition-colors text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-5 text-lg">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MdLocationOn className="text-primary mt-0.5 shrink-0" size={18} />
                <span>123 Pizza Street, Food Court, Mumbai - 400001</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <MdPhone className="text-primary shrink-0" size={18} />
                <a href="tel:+918888888888" className="hover:text-primary transition-colors">+91 88888 88888</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <MdEmail className="text-primary shrink-0" size={18} />
                <a href="mailto:hello@pizzahub.com" className="hover:text-primary transition-colors">hello@pizzahub.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-white mb-5 text-lg">Get Hot Deals 🔥</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive offers and pizza updates!</p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-surface border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                required
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary hover:bg-secondary text-white font-semibold py-3 rounded-xl text-sm transition-colors"
              >
                Subscribe 🍕
              </motion.button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} PizzaHub. All rights reserved. Made with ❤️ & 🍕
          </p>
          <div className="flex gap-4 text-sm text-gray-500">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
