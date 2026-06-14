import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatPrice } from '../../utils/formatPrice';
import { PIZZA_BASES, PIZZA_SAUCES, PIZZA_CHEESES, PIZZA_TOPPINGS_VEG, PIZZA_TOPPINGS_NONVEG } from '../../utils/constants';

const ALL_TOPPINGS = [...PIZZA_TOPPINGS_VEG, ...PIZZA_TOPPINGS_NONVEG];

const PizzaPreview = ({ pizza, customization, totalPrice }) => {
  const { base, sauce, cheese, toppings = [] } = customization || {};

  const baseInfo = PIZZA_BASES.find((b) => b.id === base);
  const sauceInfo = PIZZA_SAUCES.find((s) => s.id === sauce);
  const cheeseInfo = PIZZA_CHEESES.find((c) => c.id === cheese);
  const toppingInfos = toppings.map((t) => ALL_TOPPINGS.find((top) => top.id === t)).filter(Boolean);

  const extraPrice =
    (baseInfo?.price || 0) +
    (sauceInfo?.price || 0) +
    (cheeseInfo?.price || 0) +
    toppingInfos.reduce((sum, t) => sum + t.price, 0);

  const baseImg = pizza?.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80';

  // Map sauce colors for overlay
  const sauceOverlay = {
    tomato: 'bg-red-600/30',
    barbecue: 'bg-amber-900/30',
    'white-sauce': 'bg-white/10',
    pesto: 'bg-green-600/30',
    spicy: 'bg-red-800/30',
  };

  return (
    <div className="bg-card rounded-2xl p-5 border border-white/5 sticky top-24">
      <h3 className="text-white font-bold text-lg mb-4">Your Pizza Preview</h3>

      {/* Pizza Visual */}
      <div className="relative w-full aspect-square max-w-[220px] mx-auto mb-5">
        {/* Pizza image */}
        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl shadow-primary/20">
          <img
            src={baseImg}
            alt={pizza?.name || 'Custom Pizza'}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80'; }}
          />
          {/* Sauce overlay */}
          {sauceInfo && (
            <div className={`absolute inset-0 ${sauceOverlay[sauce] || 'bg-red-600/20'} mix-blend-multiply`} />
          )}
          {/* Topping emojis */}
          <div className="absolute inset-0 flex items-center justify-center flex-wrap gap-1 p-4">
            <AnimatePresence>
              {toppingInfos.map((topping, i) => (
                <motion.span
                  key={topping.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="text-2xl drop-shadow-lg"
                  style={{
                    position: 'absolute',
                    top: `${20 + (i * 17) % 60}%`,
                    left: `${15 + (i * 23) % 70}%`,
                  }}
                >
                  {topping.emoji}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Glow ring */}
        <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping opacity-20" />
      </div>

      {/* Selected options */}
      <div className="space-y-3 text-sm">
        <div className="flex justify-between items-center py-2 border-b border-white/5">
          <span className="text-gray-400">Base Price</span>
          <span className="text-white font-medium">{formatPrice(pizza?.basePrice || 0)}</span>
        </div>
        {baseInfo && (
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-gray-400">
              <span>{baseInfo.emoji}</span>
              <span>{baseInfo.name}</span>
            </div>
            <span className="text-white">{baseInfo.price > 0 ? `+${formatPrice(baseInfo.price)}` : 'Free'}</span>
          </div>
        )}
        {sauceInfo && (
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-gray-400">
              <div className="w-4 h-4 rounded-full border border-white/20" style={{ background: sauceInfo.color }} />
              <span>{sauceInfo.name}</span>
            </div>
            <span className="text-white">{sauceInfo.price > 0 ? `+${formatPrice(sauceInfo.price)}` : 'Free'}</span>
          </div>
        )}
        {cheeseInfo && (
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 text-gray-400">
              <span>{cheeseInfo.emoji}</span>
              <span>{cheeseInfo.name}</span>
            </div>
            <span className="text-white">{cheeseInfo.price > 0 ? `+${formatPrice(cheeseInfo.price)}` : 'Free'}</span>
          </div>
        )}
        {toppingInfos.length > 0 && (
          <div className="py-2 border-t border-white/5">
            <p className="text-gray-500 text-xs mb-1">Toppings ({toppingInfos.length})</p>
            <div className="flex flex-wrap gap-1">
              {toppingInfos.map((t) => (
                <span key={t.id} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                  {t.emoji} {t.name}
                </span>
              ))}
            </div>
          </div>
        )}
        <div className="flex justify-between items-center pt-3 border-t border-white/10">
          <span className="text-white font-bold">Total Price</span>
          <span className="text-primary font-black text-xl">
            {formatPrice((pizza?.basePrice || 0) + extraPrice)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PizzaPreview;
