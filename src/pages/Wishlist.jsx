import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';
import { formatPrice } from '../utils/helpers';
import { Heart, ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Wishlist() {
  const { wishlist, toggleWishlist, moveToCart } = useCart();
  const { showToast } = useToast();

  const handleRemove = (product) => {
    toggleWishlist(product);
    showToast(`Removed ${product.title} from wishlist.`, 'info');
  };

  const handleMoveToCart = (product) => {
    moveToCart(product);
    showToast(`Moved ${product.title} to shopping cart!`, 'success');
  };

  const getImageUrl = (path) => {
    if (!path) return '';
    return path.startsWith('/') ? path : `/${path}`;
  };

  if (wishlist.length === 0) {
    return (
      <div className="text-center py-20 max-w-md mx-auto space-y-6">
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto text-neutral-400 border border-neutral-200">
          <Heart className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-charcoal-900">Your Wishlist is Empty</h2>
          <p className="text-sm text-neutral-400">
            Keep track of items you love by tapping the heart icon. We'll save them here for later.
          </p>
        </div>
        <div className="pt-2">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-charcoal-900 hover:bg-neutral-800 text-white font-medium py-3 px-8 rounded-xl shadow-sm transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-left">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-charcoal-900 mb-1">
          Your Saved Staples
        </h1>
        <p className="text-sm text-neutral-400">
          Items you've bookmarked for later. Move them to your cart when you are ready.
        </p>
      </div>

      {/* Grid of Wishlist Items */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {wishlist.map((product) => {
          const primaryVariant = product.colors?.[0] || {};
          const imagePath = primaryVariant.mainImage || '';
          
          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-xl border border-neutral-100 p-3 card-hover-effect flex flex-col justify-between hover:shadow-premium-hover relative group"
            >
              <div>
                {/* Image display */}
                <div className="relative aspect-[4/5] bg-neutral-100 rounded-lg overflow-hidden mb-3">
                  <Link to={`/product/${product.id}`}>
                    <img 
                      src={getImageUrl(imagePath)} 
                      alt={product.title} 
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  {/* Remove Wishlist Button overlay */}
                  <button
                    onClick={() => handleRemove(product)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white text-neutral-500 hover:text-red-500 shadow-sm border border-neutral-100 transition-colors cursor-pointer"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Details */}
                <div className="px-1 space-y-1">
                  <h3 className="text-sm font-medium text-charcoal-800 line-clamp-1">
                    <Link to={`/product/${product.id}`} className="hover:text-charcoal-600 transition-colors">
                      {product.title}
                    </Link>
                  </h3>
                  <p className="text-sm font-semibold text-charcoal-900">{formatPrice(product.price)}</p>
                </div>
              </div>

              {/* Move to Cart CTA */}
              <div className="mt-3.5 space-y-1 px-1">
                <button
                  onClick={() => handleMoveToCart(product)}
                  className="w-full bg-charcoal-900 hover:bg-neutral-800 text-white text-xs font-semibold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Move to Cart
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
