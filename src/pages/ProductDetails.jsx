import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';
import products from '../products';
import ProductCard from '../components/ProductCard';
import { ProductDetailSkeleton } from '../components/SkeletonLoader';
import { 
  Heart, 
  ShoppingBag, 
  Star, 
  ChevronRight, 
  Check, 
  Plus, 
  Minus,
  Truck,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatPrice } from '../utils/helpers';

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const { showToast } = useToast();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Selected variant options
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');

  const isLiked = wishlist.some(item => item.id === product?.id);

  // Fetch product data and initialize state
  useEffect(() => {
    setLoading(true);
    // Find the product by ID
    const foundProduct = products.find((p) => p.id === parseInt(id));
    
    if (foundProduct) {
      setProduct(foundProduct);
      
      // Default to first color variant
      const defaultColor = foundProduct.colors?.[0] || null;
      setSelectedColor(defaultColor);
      
      if (defaultColor) {
        setActiveImage(defaultColor.mainImage || '');
        setSelectedSize(defaultColor.sizes?.[0] || 'M');
      }
    }
    
    // Simulate minor premium loading delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 450);
    
    return () => clearTimeout(timer);
  }, [id]);

  // Handle color change: updates image, thumbnails, and available sizes
  const handleColorChange = (colorVariant) => {
    setSelectedColor(colorVariant);
    setActiveImage(colorVariant.mainImage || '');
    // If the new color variant has sizes, select the first size or keep existing if available
    if (colorVariant.sizes?.length > 0) {
      if (colorVariant.sizes.includes(selectedSize)) {
        // Keep selected size
      } else {
        setSelectedSize(colorVariant.sizes[0]);
      }
    }
  };

  const handleQuantityIncrease = () => {
    setQuantity(prev => prev + 1);
  };

  const handleQuantityDecrease = () => {
    setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  };

  const handleAddToWishlist = () => {
    if (!product) return;
    toggleWishlist(product);
    showToast(isLiked ? 'Removed from wishlist' : 'Added to wishlist', 'info');
  };

  const handleAddToCart = () => {
    if (!product || !selectedColor) return;
    
    addToCart(product, quantity, selectedColor.name, selectedSize);
    showToast(`Added ${quantity} x ${product.title} (${selectedColor.name} / ${selectedSize}) to cart!`, 'success');
  };

  const getImageUrl = (path) => {
    if (!path) return '';
    return path.startsWith('/') ? path : `/${path}`;
  };

  if (loading) {
    return (
      <div className="py-8">
        <ProductDetailSkeleton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20 space-y-4">
        <h2 className="text-xl font-semibold text-charcoal-900">Product Not Found</h2>
        <p className="text-sm text-neutral-400">The product you are trying to view does not exist or has been removed.</p>
        <Link to="/products" className="inline-block bg-charcoal-900 text-white text-xs font-semibold py-2 px-6 rounded-lg">
          Back to Store
        </Link>
      </div>
    );
  }

  // Get related products (same category or others, excluding current)
  const relatedProducts = products
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  // All images available for this color variant
  const allImages = selectedColor
    ? [selectedColor.mainImage, ...(selectedColor.thumbnails || [])].filter(Boolean)
    : [];

  return (
    <div className="space-y-16">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-1 text-xs font-medium text-neutral-400">
        <Link to="/" className="hover:text-charcoal-900 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/products" className="hover:text-charcoal-900 transition-colors">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-charcoal-800 line-clamp-1">{product.title}</span>
      </nav>

      {/* Main Product Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        
        {/* Left Side: Images Gallery */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Vertical Thumbnails List (Desktop) */}
          <div className="order-2 md:order-1 md:col-span-2 flex md:flex-col gap-2.5 overflow-x-auto md:overflow-y-auto no-scrollbar max-h-[500px]">
            {allImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-16 h-20 md:w-full aspect-[4/5] bg-neutral-100 rounded-lg overflow-hidden border flex-shrink-0 cursor-pointer transition-all duration-200 ${
                  activeImage === img 
                    ? 'border-charcoal-900 ring-1 ring-charcoal-900' 
                    : 'border-transparent hover:border-neutral-300'
                }`}
              >
                <img 
                  src={getImageUrl(img)} 
                  alt={`${product.title} thumbnail ${idx + 1}`} 
                  className="w-full h-full object-cover object-top"
                />
              </button>
            ))}
          </div>

          {/* Main Display Image */}
          <div className="order-1 md:order-2 md:col-span-10 aspect-[4/5] bg-neutral-100 rounded-2xl overflow-hidden border border-neutral-100">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                src={getImageUrl(activeImage)}
                alt={product.title}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Product Details */}
        <div className="lg:col-span-5 space-y-6 text-left">
          {/* Badges, Title, Price */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">
                Staples
              </span>
              <div className="flex items-center gap-1 text-xs text-neutral-600 bg-neutral-100 py-1 px-2.5 rounded-full font-medium">
                <Star className="w-3.5 h-3.5 fill-neutral-400 text-neutral-400" />
                <span>4.8 (82 reviews)</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-charcoal-900 leading-tight">
              {product.title}
            </h1>
            <p className="text-2xl font-bold text-charcoal-900">{formatPrice(product.price)}</p>
          </div>

          <hr className="border-neutral-200/50" />

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
              Overview
            </h3>
            <p className="text-sm text-neutral-500 font-light leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Color Selector */}
          {product.colors?.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-charcoal-900">
                <span>Color</span>
                <span className="text-neutral-400 lowercase normal-case font-medium">{selectedColor?.name}</span>
              </div>
              <div className="flex gap-2.5">
                {product.colors.map((colorVal) => (
                  <button
                    key={colorVal.name}
                    onClick={() => handleColorChange(colorVal)}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer relative ${
                      selectedColor?.name === colorVal.name
                        ? 'border-charcoal-900 scale-105'
                        : 'border-neutral-200/80 hover:border-neutral-400'
                    }`}
                    title={colorVal.name}
                  >
                    <span 
                      className="w-7 h-7 rounded-full block border border-neutral-100"
                      style={{
                        backgroundColor: 
                          colorVal.name.toLowerCase() === 'white' ? '#ffffff' : 
                          colorVal.name.toLowerCase() === 'green' ? '#3f6212' : 
                          colorVal.name.toLowerCase() === 'yellow' ? '#f59e0b' : 
                          colorVal.name.toLowerCase() === 'red' ? '#dc2626' : 
                          colorVal.name.toLowerCase() === 'maroon' ? '#800000' : 
                          colorVal.name.toLowerCase() === 'blue' ? '#1d4ed8' : 
                          colorVal.name.toLowerCase() === 'grey' ? '#6b7280' : 
                          colorVal.name.toLowerCase() === 'black' ? '#000000' : 
                          colorVal.name.toLowerCase() === 'brown' ? '#78350f' : '#ccc'
                      }}
                    />
                    {selectedColor?.name === colorVal.name && (
                      <Check className={`w-3.5 h-3.5 absolute ${colorVal.name.toLowerCase() === 'white' || colorVal.name.toLowerCase() === 'yellow' ? 'text-charcoal-900' : 'text-white'}`} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {selectedColor?.sizes?.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-charcoal-900">
                <span>Select Size</span>
                <span className="text-neutral-400 lowercase normal-case font-medium">Standard Fit</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedColor.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`h-10 px-4 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-charcoal-900 border-charcoal-900 text-white'
                        : 'bg-white border-neutral-200 text-neutral-600 hover:border-neutral-400'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          <hr className="border-neutral-200/50" />

          {/* Quantity and Actions */}
          <div className="space-y-4">
            <div className="flex gap-4 items-center">
              
              {/* Quantity Changer */}
              <div className="flex items-center bg-neutral-100 rounded-lg h-12 border border-neutral-200/20">
                <button
                  onClick={handleQuantityDecrease}
                  className="px-3.5 h-full flex items-center justify-center text-neutral-500 hover:text-charcoal-900 transition-colors cursor-pointer"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold text-charcoal-900">
                  {quantity}
                </span>
                <button
                  onClick={handleQuantityIncrease}
                  className="px-3.5 h-full flex items-center justify-center text-neutral-500 hover:text-charcoal-900 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-charcoal-900 hover:bg-neutral-800 text-white font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2.5 shadow-md transition-colors cursor-pointer text-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>

              {/* Wishlist Button */}
              <button
                onClick={handleAddToWishlist}
                className={`p-3.5 rounded-xl border border-neutral-200 flex items-center justify-center hover:bg-neutral-50 hover:border-neutral-300 transition-all cursor-pointer`}
                title={isLiked ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart className={`w-5 h-5 transition-colors duration-200 ${isLiked ? 'fill-red-500 text-red-500 border-red-500' : 'text-neutral-500'}`} />
              </button>

            </div>

            {/* Availability details */}
            <p className="text-xs text-neutral-400 text-center sm:text-left">
              In Stock &bull; Ready to ship in 24 hours
            </p>
          </div>

          {/* Delivery & Returns Details */}
          <div className="pt-4 border-t border-neutral-100 grid grid-cols-3 gap-2.5 text-center text-[10px] text-neutral-500 uppercase font-semibold">
            <div className="space-y-1">
              <Truck className="w-4 h-4 mx-auto text-neutral-400" />
              <span>Free Delivery</span>
            </div>
            <div className="space-y-1">
              <RefreshCw className="w-4 h-4 mx-auto text-neutral-400" />
              <span>30-Day Returns</span>
            </div>
            <div className="space-y-1">
              <ShieldCheck className="w-4 h-4 mx-auto text-neutral-400" />
              <span>Secure Checkout</span>
            </div>
          </div>

        </div>

      </div>

      {/* Specifications Block */}
      <section className="bg-white rounded-2xl p-6 md:p-8 border border-neutral-100 space-y-6 text-left">
        <h3 className="text-base font-bold text-charcoal-900">Product Specifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 text-sm">
          {[
            { name: 'Fabric Composition', value: '100% Organic combed cotton' },
            { name: 'Material Weight', value: '220 GSM heavyweight jersey' },
            { name: 'Fit Details', value: 'Relaxed drop-shoulder silhouette' },
            { name: 'Care Instructions', value: 'Machine wash cold, tumble dry low' },
            { name: 'Designed in', value: 'New York, USA' },
            { name: 'Sourcing', value: 'Ethically manufactured in Portugal' }
          ].map((spec, idx) => (
            <div key={idx} className="flex justify-between py-2.5 border-b border-neutral-100">
              <span className="text-neutral-400 font-medium">{spec.name}</span>
              <span className="text-charcoal-900 font-semibold">{spec.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="space-y-8">
          <div className="text-left border-b border-neutral-200/50 pb-4">
            <h2 className="text-xl font-bold tracking-tight text-charcoal-900">Related Products</h2>
            <p className="text-xs text-neutral-400 mt-1">Staples that complement this item beautifully.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
