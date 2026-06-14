import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    avatar: 'P',
    rating: 5,
    review: 'The pizza customizer is absolutely brilliant! I built my dream pizza with cheese burst base, pesto sauce, and all my favorite toppings. Arrived in 40 minutes, still hot and perfect. PizzaHub has ruined all other pizzas for me! 🍕',
    pizza: 'Custom Cheese Burst',
    color: 'from-pink-500 to-purple-600',
  },
  {
    name: 'Rahul Mehta',
    location: 'Bangalore',
    avatar: 'R',
    rating: 5,
    review: 'Ordered the Pepperoni Feast for our office party. 10 pizzas, all delivered on time and incredibly fresh. The live tracking feature kept everyone excited. This is by far the best pizza delivery service in the city!',
    pizza: 'Pepperoni Feast',
    color: 'from-orange-500 to-red-600',
  },
  {
    name: 'Ananya Gupta',
    location: 'Delhi',
    avatar: 'A',
    rating: 5,
    review: "As a vegetarian, I love how many options I have. The Veggie Supreme with white sauce is my go-to every Friday night. The ingredients are so fresh you can taste the difference. Can't imagine going back to other pizza brands.",
    pizza: 'Veggie Supreme',
    color: 'from-green-500 to-teal-600',
  },
  {
    name: 'Karthik Nair',
    location: 'Chennai',
    avatar: 'K',
    rating: 5,
    review: 'The Four Cheese pizza is an absolute masterpiece. Thick, gooey, and absolutely divine. Payment through Razorpay was seamless. Order tracking worked perfectly. Delivery guy was super professional. 10/10 will order again!',
    pizza: 'Four Cheese',
    color: 'from-yellow-500 to-orange-600',
  },
  {
    name: 'Sneha Patel',
    location: 'Ahmedabad',
    avatar: 'S',
    rating: 5,
    review: 'I tried PizzaHub on a friend\'s recommendation and I\'m hooked. The BBQ Chicken pizza is smoky, cheesy perfection. The app is beautiful and so easy to use. My family now orders at least twice a week! Amazing quality.',
    pizza: 'BBQ Chicken',
    color: 'from-blue-500 to-indigo-600',
  },
];

const StarRating = ({ rating }) => (
  <div className="flex gap-1">
    {Array(5).fill(0).map((_, i) => (
      <FiStar key={i} size={14} className={i < rating ? 'fill-accent text-accent' : 'text-gray-600'} />
    ))}
  </div>
);

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  return (
    <section className="py-20 section-padding bg-gradient-to-b from-transparent to-card/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Testimonials</span>
          <h2 className="text-4xl lg:text-5xl font-display font-black text-white mt-2">
            What Our Customers <span className="gradient-text">Say</span>
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main testimonial */}
          <div className="relative overflow-hidden min-h-[280px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                initial={{ opacity: 0, x: direction * 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -100 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="bg-card border border-white/10 rounded-3xl p-8 lg:p-10"
              >
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  {/* Avatar */}
                  <div className="shrink-0">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${testimonials[current].color} flex items-center justify-center text-white font-display font-black text-2xl shadow-xl`}>
                      {testimonials[current].avatar}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <h4 className="text-white font-bold text-lg">{testimonials[current].name}</h4>
                        <p className="text-gray-500 text-sm">{testimonials[current].location}</p>
                      </div>
                      <div className="text-right">
                        <StarRating rating={testimonials[current].rating} />
                        <span className="text-xs text-gray-500 mt-1 block">{testimonials[current].pizza}</span>
                      </div>
                    </div>

                    <blockquote className="text-gray-300 text-base lg:text-lg leading-relaxed relative">
                      <span className="text-5xl text-primary/20 font-display absolute -top-4 -left-2 leading-none">"</span>
                      <span className="relative z-10">{testimonials[current].review}</span>
                    </blockquote>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`transition-all duration-300 rounded-full ${i === current ? 'bg-primary w-8 h-2' : 'bg-white/20 w-2 h-2 hover:bg-white/40'}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <motion.button
                onClick={prev}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl bg-surface hover:bg-primary border border-white/10 hover:border-primary text-gray-400 hover:text-white flex items-center justify-center transition-all"
              >
                <FiChevronLeft size={20} />
              </motion.button>
              <motion.button
                onClick={next}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-xl bg-surface hover:bg-primary border border-white/10 hover:border-primary text-gray-400 hover:text-white flex items-center justify-center transition-all"
              >
                <FiChevronRight size={20} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom mini reviews grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <motion.button
              key={i}
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              whileHover={{ scale: 1.05 }}
              className={`p-4 rounded-xl border transition-all text-left ${i === current ? 'border-primary bg-primary/10' : 'border-white/5 bg-card hover:border-white/20'}`}
            >
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm mb-2`}>
                {t.avatar}
              </div>
              <p className="text-white text-xs font-semibold truncate">{t.name}</p>
              <p className="text-gray-500 text-xs truncate">{t.location}</p>
              <StarRating rating={t.rating} />
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
