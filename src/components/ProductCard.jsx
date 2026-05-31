import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from './Toast';
import { formatPrice } from '../utils/helpers';
import { motion } from 'framer-motion';

export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist, addToCart } = useCart();
  const { showToast } = useToast();

  const isLiked = wishlist.some(item => item.id === product.id);

  // Get primary color and image details
  const primaryVariant = product.colors?.[0] || {};
  const imagePath = primaryVariant.mainImage || '';
  
  // Format price in PKR
  const displayPrice = formatPrice(product.price);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    showToast(
      isLiked 
        ? 'Removed from wishlist' 
        : 'Added to wishlist',
      'info'
    );
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Add default variant options
    const defaultColor = primaryVariant.name || 'default';
    const defaultSize = primaryVariant.sizes?.[0] || 'default';
    
    addToCart(product, 1, defaultColor, defaultSize);
    showToast(`Added ${product.title} to cart!`, 'success');
  };

  const getImageUrl = (path) => {
    if (!path) return '';
    return path.startsWith('/') ? path : `/${path}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative bg-white rounded-xl border border-neutral-100/80 p-3 card-hover-effect hover:shadow-premium-hover flex flex-col justify-between"
    >
      <Link to={`/product/${product.id}`} className="block h-full flex flex-col">
        {/* Product Image Container */}
        <div className="relative aspect-[4/5] bg-neutral-100 rounded-lg overflow-hidden mb-3">
          <img
            src={getImageUrl(imagePath)}
            alt={product.title}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* Quick actions (Wishlist button) */}
          <button
            onClick={handleWishlistToggle}
            className={`absolute top-2.5 right-2.5 p-2 rounded-full glassmorphism shadow-sm border border-neutral-200/40 text-neutral-600 hover:text-red-500 hover:scale-110 active:scale-95 transition-all z-10`}
            aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart 
              className={`w-4 h-4 transition-colors duration-200 ${isLiked ? 'fill-red-500 text-red-500' : 'text-neutral-600'}`} 
            />
          </button>

          {/* Quick Add Overlay on Hover (Desktop) */}
          <div className="absolute inset-x-3 bottom-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden md:block z-10">
            <button
              onClick={handleQuickAdd}
              className="w-full bg-charcoal-900 hover:bg-neutral-800 text-white text-xs font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Quick Add
            </button>
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-grow flex flex-col justify-between px-1">
          <div>
            {/* Category & Rating */}
            <div className="flex items-center justify-between text-[11px] font-medium text-neutral-400 uppercase tracking-wider mb-1">
              <span>{primaryVariant.name ? `${primaryVariant.name} Variant` : 'Essential'}</span>
              <span className="flex items-center gap-0.5 text-neutral-500 lowercase normal-case text-xs">
                <Star className="w-3 h-3 fill-neutral-400 text-neutral-400" />
                <span className="font-semibold text-neutral-700">4.8</span>
              </span>
            </div>

            {/* Title */}
            <h3 className="text-sm font-medium text-charcoal-800 line-clamp-1 group-hover:text-charcoal-900 transition-colors mb-1.5">
              {product.title}
            </h3>
          </div>

          <div className="flex items-center justify-between mt-1">
            {/* Price */}
            <span className="text-sm font-semibold text-charcoal-900">
              {displayPrice}
            </span>
            
            {/* Colors list preview */}
            <div className="flex gap-1 items-center">
              {product.colors?.slice(0, 3).map((col, idx) => (
                <span 
                  key={idx}
                  className="w-2.5 h-2.5 rounded-full border border-neutral-200"
                  style={{
                    backgroundColor: 
                      col.name.toLowerCase() === 'white' ? '#ffffff' : 
                      col.name.toLowerCase() === 'green' ? '#3f6212' : 
                      col.name.toLowerCase() === 'yellow' ? '#f59e0b' : 
                      col.name.toLowerCase() === 'red' ? '#dc2626' : 
                      col.name.toLowerCase() === 'maroon' ? '#800000' : 
                      col.name.toLowerCase() === 'blue' ? '#1d4ed8' : 
                      col.name.toLowerCase() === 'grey' ? '#6b7280' : 
                      col.name.toLowerCase() === 'black' ? '#000000' : 
                      col.name.toLowerCase() === 'brown' ? '#78350f' : '#ccc'
                  }}
                  title={col.name}
                />
              ))}
              {product.colors?.length > 3 && (
                <span className="text-[10px] text-neutral-400 font-semibold pl-0.5">
                  +{product.colors.length - 3}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Quick Add Button (Mobile Only) */}
      <div className="mt-3 block md:hidden">
        <button
          onClick={handleQuickAdd}
          className="w-full bg-neutral-100 hover:bg-neutral-200 text-charcoal-900 text-xs font-semibold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
