import React from 'react';
import { motion } from 'framer-motion';
import { ORDER_STATUSES } from '../../utils/constants';

const OrderTimeline = ({ currentStatus }) => {
  const statuses = ORDER_STATUSES.filter((s) => s.key !== 'cancelled');
  const currentIndex = statuses.findIndex((s) => s.key === currentStatus);

  return (
    <div className="space-y-0">
      {statuses.map((status, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isPending = index > currentIndex;

        return (
          <div key={status.key} className="flex gap-4">
            {/* Timeline line & dot */}
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 z-10 ${
                  isCompleted
                    ? 'bg-green-500/20 border-2 border-green-500'
                    : isCurrent
                    ? 'bg-primary/20 border-2 border-primary shadow-lg shadow-primary/30'
                    : 'bg-surface border-2 border-white/10'
                }`}
              >
                {isCompleted ? '✅' : isCurrent ? (
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    {status.icon}
                  </motion.span>
                ) : (
                  <span className="opacity-40">{status.icon}</span>
                )}
              </motion.div>
              {index < statuses.length - 1 && (
                <div className={`w-0.5 h-8 my-1 transition-colors duration-500 ${
                  isCompleted ? 'bg-green-500' : isCurrent ? 'bg-primary/50' : 'bg-white/10'
                }`} />
              )}
            </div>

            {/* Content */}
            <div className={`pb-6 ${index === statuses.length - 1 ? 'pb-0' : ''}`}>
              <p className={`font-semibold text-sm ${
                isCompleted ? 'text-green-400' : isCurrent ? 'text-white' : 'text-gray-500'
              }`}>
                {status.label}
                {isCurrent && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="ml-2 text-primary text-xs font-medium"
                  >
                    ● Live
                  </motion.span>
                )}
              </p>
              <p className={`text-xs mt-0.5 ${isPending ? 'text-gray-600' : 'text-gray-400'}`}>
                {status.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OrderTimeline;
