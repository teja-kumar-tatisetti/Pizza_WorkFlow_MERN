import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import {
  PIZZA_BASES, PIZZA_SAUCES, PIZZA_CHEESES,
  PIZZA_TOPPINGS_VEG, PIZZA_TOPPINGS_NONVEG
} from '../../utils/constants';
import { formatPrice } from '../../utils/formatPrice';

const StepHeader = ({ step, title, subtitle }) => (
  <div className="flex items-center gap-3 mb-5">
    <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0">
      {step}
    </div>
    <div>
      <h3 className="text-white font-bold text-lg">{title}</h3>
      {subtitle && <p className="text-gray-400 text-xs mt-0.5">{subtitle}</p>}
    </div>
  </div>
);

const OptionCard = ({ selected, onClick, children, className = '' }) => (
  <motion.button
    type="button"
    onClick={onClick}
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    className={`relative p-4 rounded-xl border-2 text-left transition-all duration-200 w-full ${
      selected
        ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10'
        : 'border-white/5 bg-surface hover:border-white/20'
    } ${className}`}
  >
    {selected && (
      <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
        <FiCheck size={10} className="text-white" />
      </div>
    )}
    {children}
  </motion.button>
);

const ToppingChip = ({ topping, selected, onToggle }) => (
  <motion.button
    type="button"
    onClick={() => onToggle(topping.id)}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all duration-200 ${
      selected
        ? 'bg-primary/20 border-primary text-white'
        : 'bg-surface border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
    }`}
  >
    <span className="text-base">{topping.emoji}</span>
    <span>{topping.name}</span>
    {topping.price > 0 && (
      <span className={`text-xs ${selected ? 'text-primary' : 'text-gray-500'}`}>
        +{formatPrice(topping.price)}
      </span>
    )}
    {selected && <FiCheck size={12} className="text-primary ml-auto" />}
  </motion.button>
);

const PizzaCustomizer = ({ customization, onChange }) => {
  const { base, sauce, cheese, toppings } = customization;

  const update = (key, value) => onChange({ ...customization, [key]: value });

  const toggleTopping = (id) => {
    const updated = toppings.includes(id)
      ? toppings.filter((t) => t !== id)
      : [...toppings, id];
    onChange({ ...customization, toppings: updated });
  };

  return (
    <div className="space-y-8">
      {/* Step 1: Base */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl p-6 border border-white/5"
      >
        <StepHeader step="1" title="Choose Your Base" subtitle="The foundation of your perfect pizza" />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {PIZZA_BASES.map((b) => (
            <OptionCard key={b.id} selected={base === b.id} onClick={() => update('base', b.id)}>
              <div className="text-3xl mb-2">{b.emoji}</div>
              <p className="text-white font-semibold text-sm">{b.name}</p>
              <p className="text-gray-500 text-xs mt-0.5">{b.description}</p>
              <p className="text-primary font-bold text-sm mt-1">
                {b.price === 0 ? 'Included' : `+${formatPrice(b.price)}`}
              </p>
            </OptionCard>
          ))}
        </div>
      </motion.div>

      {/* Step 2: Sauce */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
        className="bg-card rounded-2xl p-6 border border-white/5"
      >
        <StepHeader step="2" title="Pick Your Sauce" subtitle="The soul of every great pizza" />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {PIZZA_SAUCES.map((s) => (
            <OptionCard key={s.id} selected={sauce === s.id} onClick={() => update('sauce', s.id)}>
              <div className="w-8 h-8 rounded-full mb-2 border-2 border-white/20" style={{ background: s.color }} />
              <p className="text-white font-semibold text-sm">{s.name}</p>
              <p className="text-gray-500 text-xs mt-0.5">{s.description}</p>
              <p className="text-primary font-bold text-sm mt-1">
                {s.price === 0 ? 'Included' : `+${formatPrice(s.price)}`}
              </p>
            </OptionCard>
          ))}
        </div>
      </motion.div>

      {/* Step 3: Cheese */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="bg-card rounded-2xl p-6 border border-white/5"
      >
        <StepHeader step="3" title="Select Your Cheese" subtitle="Because everything's better with cheese" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PIZZA_CHEESES.map((c) => (
            <OptionCard key={c.id} selected={cheese === c.id} onClick={() => update('cheese', c.id)}>
              <div className="text-3xl mb-2">{c.emoji}</div>
              <p className="text-white font-semibold text-sm">{c.name}</p>
              <p className="text-gray-500 text-xs mt-0.5">{c.description}</p>
              <p className="text-primary font-bold text-sm mt-1">
                {c.price === 0 ? 'Included' : `+${formatPrice(c.price)}`}
              </p>
            </OptionCard>
          ))}
        </div>
      </motion.div>

      {/* Step 4: Toppings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="bg-card rounded-2xl p-6 border border-white/5"
      >
        <StepHeader step="4" title="Add Toppings" subtitle={`${toppings.length} selected — go wild!`} />

        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold text-green-400 uppercase tracking-wider mb-3">🥦 Vegetarian</p>
            <div className="flex flex-wrap gap-2">
              {PIZZA_TOPPINGS_VEG.map((t) => (
                <ToppingChip key={t.id} topping={t} selected={toppings.includes(t.id)} onToggle={toggleTopping} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3">🍗 Non-Vegetarian</p>
            <div className="flex flex-wrap gap-2">
              {PIZZA_TOPPINGS_NONVEG.map((t) => (
                <ToppingChip key={t.id} topping={t} selected={toppings.includes(t.id)} onToggle={toggleTopping} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PizzaCustomizer;
