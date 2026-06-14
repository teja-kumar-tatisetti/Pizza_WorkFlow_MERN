import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiStar } from 'react-icons/fi';
import { MdTimer, MdVerified } from 'react-icons/md';

const floatingIngredients = [
  { emoji: '🍅', top: '15%', left: '8%', delay: 0 },
  { emoji: '🧀', top: '70%', left: '5%', delay: 0.5 },
  { emoji: '🫑', top: '20%', right: '6%', delay: 0.3 },
  { emoji: '🍄', top: '65%', right: '8%', delay: 0.8 },
  { emoji: '🧅', top: '45%', left: '3%', delay: 1 },
  { emoji: '🌶️', top: '40%', right: '4%', delay: 0.6 },
];

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const heroImages = [
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80',
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-dark">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A0800] via-dark to-dark" />
      <div className="absolute inset-0 hero-pattern opacity-30" />
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      {/* Floating Ingredients */}
      {floatingIngredients.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl pointer-events-none hidden lg:block"
          style={{ top: item.top, left: item.left, right: item.right }}
          animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: item.delay, ease: 'easeInOut' }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32 grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* Left Content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-sm font-semibold px-4 py-2 rounded-full">
              🔥 Hot & Fresh — Delivered in 45 mins
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-display font-black text-white leading-tight"
          >
            Craft Your{' '}
            <span className="gradient-text block">Perfect Pizza</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg lg:text-xl leading-relaxed max-w-lg"
          >
            Fresh Ingredients, Unlimited Choices, Lightning Fast Delivery. Build your dream pizza from scratch and get it delivered hot to your door.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/menu" className="group flex items-center gap-2 bg-primary hover:bg-secondary text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-primary/20 hover:shadow-primary/40 text-lg">
              Order Now
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/customize" className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 text-lg">
              🍕 Build Your Pizza
            </Link>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-6"
          >
            {[
              { icon: <MdTimer className="text-primary" size={18} />, text: '45 Min Delivery' },
              { icon: <FiStar className="text-accent fill-accent" size={18} />, text: '4.8★ Rating' },
              { icon: <MdVerified className="text-green-400" size={18} />, text: 'FSSAI Certified' },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-gray-400 text-sm">
                {icon}
                <span>{text}</span>
              </div>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5"
          >
            {[
              { value: '50K+', label: 'Happy Customers' },
              { value: '100+', label: 'Pizza Varieties' },
              { value: '4.8★', label: 'Average Rating' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-display font-black text-primary">{value}</p>
                <p className="text-gray-500 text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Pizza Image with animations */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: 'spring', damping: 20 }}
          className="hidden lg:flex items-center justify-center relative"
        >
          {/* Glow rings */}
          <div className="absolute w-[520px] h-[520px] rounded-full border border-primary/10 animate-spin-slow" />
          <div className="absolute w-[420px] h-[420px] rounded-full border border-primary/15" />
          <div className="absolute w-[480px] h-[480px] bg-primary/10 rounded-full blur-3xl" />

          {/* Main pizza */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-[400px] h-[400px]"
          >
            <img
              src={heroImages[currentImage]}
              alt="Delicious PizzaHub Pizza"
              className="w-full h-full object-cover rounded-full border-4 border-primary/40 shadow-2xl shadow-primary/30"
              key={currentImage}
            />
            {/* Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1 }}
              className="absolute -bottom-4 -right-4 bg-card border border-primary/30 rounded-2xl px-4 py-3 shadow-xl"
            >
              <p className="text-accent font-bold text-sm">🔥 Bestseller</p>
              <p className="text-gray-400 text-xs">Margherita Special</p>
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute -top-4 -left-4 bg-card border border-green-500/30 rounded-2xl px-4 py-3 shadow-xl"
            >
              <p className="text-green-400 font-bold text-sm">✅ Fresh</p>
              <p className="text-gray-400 text-xs">Just out of oven</p>
            </motion.div>
          </motion.div>

          {/* Image dots */}
          <div className="absolute bottom-0 flex gap-2">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentImage(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === currentImage ? 'bg-primary w-6' : 'bg-white/20'}`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-1">
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
