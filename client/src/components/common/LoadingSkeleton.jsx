import React from 'react';

const Skeleton = ({ className = '' }) => (
  <div className={`animate-pulse bg-white/10 rounded-lg ${className}`} />
);

export const PizzaCardSkeleton = () => (
  <div className="bg-card rounded-2xl overflow-hidden">
    <Skeleton className="h-52 w-full rounded-none" />
    <div className="p-5 space-y-3">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
      <div className="flex justify-between items-center pt-2">
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-10 w-24 rounded-xl" />
      </div>
    </div>
  </div>
);

export const OrderCardSkeleton = () => (
  <div className="bg-card rounded-2xl p-6 space-y-4">
    <div className="flex justify-between">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-5 w-24" />
    </div>
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-3/4" />
    <div className="flex justify-between pt-2">
      <Skeleton className="h-8 w-20 rounded-lg" />
      <Skeleton className="h-8 w-28 rounded-xl" />
    </div>
  </div>
);

const LoadingSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
    {Array(6).fill(0).map((_, i) => <PizzaCardSkeleton key={i} />)}
  </div>
);

export default LoadingSkeleton;
