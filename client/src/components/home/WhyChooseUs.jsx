import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    emoji: '🌿',
    title: 'Fresh Ingredients',
    description: 'We source the finest, freshest ingredients daily from local farms. No preservatives, no compromises.',
    color: 'from-green-500/20 to-green-500/5',
    border: 'border-green-500/20',
    glow: 'shadow-green-500/10',
  },
  {
    emoji: '⚡',
    title: 'Lightning Fast Delivery',
    description: 'From oven to your door in 45 minutes or less. Our fleet of riders ensures your pizza arrives piping hot.',
    color: 'from-yellow-500/20 to-yellow-500/5',
    border: 'border-yellow-500/20',
    glow: 'shadow-yellow-500/10',
  },
  {
    emoji: '📍',
    title: 'Live Order Tracking',
    description: 'Watch your order journey in real-time. From kitchen to doorstep — you\'re always in the know.',
    color: 'from-blue-500/20 to-blue-500/5',
    border: 'border-blue-500/20',
    glow: 'shadow-blue-500/10',
  },
  {
    emoji: '🔒',
    title: 'Secure Payments',
    description: 'Bank-grade encryption with Razorpay. Pay via UPI, cards, netbanking or wallets — all 100% secure.',
    color: 'from-purple-500/20 to-purple-500/5',
    border: 'border-purple-500/20',
    glow: 'shadow-purple-500/10',
  },
  {
    emoji: '🍕',
    title: 'Unlimited Customization',
    description: 'Choose your base, sauce, cheese, and 9+ toppings. Build the pizza you\'ve always dreamed of.',
    color: 'from-primary/20 to-primary/5',
    border: 'border-primary/20',
    glow: 'shadow-primary/10',
  },
  {
    emoji: '🎁',
    title: 'Loyalty Rewards',
    description: 'Earn points on every order. Redeem for free pizzas, discounts, and exclusive deals.',
    color: 'from-accent/20 to-accent/5',
    border: 'border-accent/20',
    glow: 'shadow-accent/10',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/2 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Why PizzaHub</span>
          <h2 className="text-4xl lg:text-5xl font-display font-black text-white mt-2">
            Why People <span className="gradient-text">Love Us</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto text-lg">
            We're not just a pizza place — we're a pizza experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className={`bg-gradient-to-br ${feature.color} border ${feature.border} rounded-2xl p-7 cursor-default shadow-xl ${feature.glow} hover:shadow-2xl transition-all duration-300`}
            >
              <div className="text-5xl mb-5">{feature.emoji}</div>
              <h3 className="text-white font-bold text-xl mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 border border-primary/20 rounded-3xl p-10 text-center"
        >
          <h3 className="text-3xl font-display font-black text-white mb-3">
            Ready to experience the best pizza?
          </h3>
          <p className="text-gray-400 mb-7 text-lg">
            Join 50,000+ happy customers who order PizzaHub every week.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <motion.a
              href="/menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary hover:bg-secondary text-white font-bold px-10 py-4 rounded-xl transition-colors text-lg shadow-xl shadow-primary/20"
            >
              Order Now 🍕
            </motion.a>
            <motion.a
              href="/customize"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-10 py-4 rounded-xl transition-colors text-lg border border-white/10"
            >
              Build Your Own
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
