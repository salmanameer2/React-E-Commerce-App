import React from 'react';

/**
 * Skeleton Card for Product items
 */
export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-neutral-100 p-4 animate-shimmer space-y-4">
      {/* Image Block */}
      <div className="aspect-[4/5] bg-neutral-100 rounded-lg w-full" />
      {/* Category Block */}
      <div className="h-3.5 bg-neutral-100 rounded w-1/4" />
      {/* Title Block */}
      <div className="space-y-2">
        <div className="h-4 bg-neutral-100 rounded w-3/4" />
        <div className="h-4 bg-neutral-100 rounded w-1/2" />
      </div>
      {/* Pricing and Action Block */}
      <div className="flex justify-between items-center pt-2">
        <div className="h-5 bg-neutral-100 rounded w-1/4" />
        <div className="h-8 bg-neutral-100 rounded-full w-24" />
      </div>
    </div>
  );
}

/**
 * Skeleton Loader for Product Details page
 */
export function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 animate-shimmer">
      {/* Gallery Section */}
      <div className="space-y-4">
        <div className="aspect-square bg-neutral-100 rounded-2xl w-full" />
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="aspect-square bg-neutral-100 rounded-lg" />
          ))}
        </div>
      </div>
      
      {/* Info Section */}
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="h-4 bg-neutral-100 rounded w-1/4" />
          <div className="h-8 bg-neutral-100 rounded w-3/4" />
          <div className="h-5 bg-neutral-100 rounded w-1/3" />
        </div>
        
        <hr className="border-neutral-100" />
        
        <div className="space-y-2">
          <div className="h-4 bg-neutral-100 rounded w-full" />
          <div className="h-4 bg-neutral-100 rounded w-5/6" />
          <div className="h-4 bg-neutral-100 rounded w-2/3" />
        </div>
        
        <div className="space-y-3">
          <div className="h-4 bg-neutral-100 rounded w-1/6" />
          <div className="flex gap-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-neutral-100" />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="h-4 bg-neutral-100 rounded w-1/6" />
          <div className="flex gap-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="w-12 h-8 rounded bg-neutral-100" />
            ))}
          </div>
        </div>
        
        <hr className="border-neutral-100" />
        
        <div className="flex gap-4 items-center">
          <div className="w-24 h-10 bg-neutral-100 rounded-full" />
          <div className="flex-1 h-12 bg-neutral-100 rounded-full" />
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton Loader for Cart items
 */
export function CartItemSkeleton() {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-neutral-100 animate-shimmer">
      <div className="w-20 h-24 bg-neutral-100 rounded-lg flex-shrink-0" />
      <div className="flex-1 min-w-0 space-y-2">
        <div className="h-4 bg-neutral-100 rounded w-1/3" />
        <div className="h-3.5 bg-neutral-100 rounded w-1/4" />
      </div>
      <div className="w-20 h-8 bg-neutral-100 rounded" />
      <div className="w-16 h-4 bg-neutral-100 rounded text-right" />
    </div>
  );
}
