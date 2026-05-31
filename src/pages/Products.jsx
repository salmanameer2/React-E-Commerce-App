import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import products from '../products';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/SkeletonLoader';
import { parsePrice } from '../utils/helpers';
import { SlidersHorizontal, Search, RotateCcw, ArrowUpDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Dynamically classify category based on title keyword matching
const getProductCategory = (product) => {
  const title = product.title.toLowerCase();
  if (title.includes('t-shirt') || title.includes('tee')) return 'T-Shirt';
  if (title.includes('sweater') || title.includes('turtleneck')) return 'Sweater';
  if (title.includes('polo')) return 'Polo';
  if (title.includes('denim') || title.includes('shirt')) return 'Denim';
  return 'Other';
};

const CATEGORIES = ['All', 'T-Shirt', 'Sweater', 'Polo', 'Denim'];

export default function Products() {
  const { searchQuery, setSearchQuery } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Local filter states
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  // URL Param Sync with context/state
  const categoryParam = searchParams.get('category') || 'All';
  const sortParam = searchParams.get('sort') || 'default';

  // Simulate premium skeleton load on filter change
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [categoryParam, sortParam, searchQuery]);

  // Set URL Param handlers
  const handleCategorySelect = (category) => {
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  const handleSortSelect = (sortOption) => {
    if (sortOption === 'default') {
      searchParams.delete('sort');
    } else {
      searchParams.set('sort', sortOption);
    }
    setSearchParams(searchParams);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSearchParams({});
  };

  // Filter & Sort Logic
  const filteredProducts = products
    .filter((product) => {
      // 1. Category Filter
      if (categoryParam !== 'All') {
        const cat = getProductCategory(product);
        if (cat !== categoryParam) return false;
      }
      
      // 2. Search Query Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = product.title.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesColor = product.colors?.some(c => c.name.toLowerCase().includes(query));
        return matchesTitle || matchesDesc || matchesColor;
      }
      
      return true;
    })
    .sort((a, b) => {
      // 3. Sorting
      if (sortParam === 'price-asc') {
        return parsePrice(a.price) - parsePrice(b.price);
      }
      if (sortParam === 'price-desc') {
        return parsePrice(b.price) - parsePrice(a.price);
      }
      if (sortParam === 'newest') {
        return b.id - a.id;
      }
      return 0; // default (order by ID)
    });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-neutral-200/50">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-charcoal-900 mb-1">
            Shop Staples
          </h1>
          <p className="text-sm text-neutral-400">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} available
          </p>
        </div>
        
        {/* Controls: Search and Filter Toggles */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Mobile search bar */}
          <div className="relative flex-1 sm:hidden">
            <input
              type="text"
              placeholder="Search staples..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-neutral-200 text-xs px-3 py-2 pl-9 rounded-lg focus:outline-none focus:border-charcoal-950 focus:ring-1 focus:ring-charcoal-950"
            />
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <button
            onClick={() => setShowMobileFilters(true)}
            className="flex sm:hidden items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-charcoal-900 border border-neutral-200 text-xs font-semibold py-2 px-3.5 rounded-lg transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
          </button>
        </div>
      </div>

      {/* Grid Layout (Sidebar Filters + Products Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3 space-y-6 bg-white p-6 rounded-xl border border-neutral-100/80 sticky top-24">
          {/* Category Filter */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
              Categories
            </h3>
            <div className="flex flex-col gap-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`text-left text-sm py-1.5 px-2.5 rounded-md transition-all cursor-pointer ${
                    categoryParam === cat
                      ? 'bg-neutral-100 font-semibold text-charcoal-900'
                      : 'text-neutral-500 hover:bg-neutral-50 hover:text-charcoal-900'
                  }`}
                >
                  {cat} {cat !== 'All' ? 's' : ''}
                </button>
              ))}
            </div>
          </div>

          <hr className="border-neutral-100" />

          {/* Sort By Filter */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
              Sort By
            </h3>
            <div className="flex flex-col gap-1">
              {[
                { label: 'Featured', value: 'default' },
                { label: 'Price: Low to High', value: 'price-asc' },
                { label: 'Price: High to Low', value: 'price-desc' },
                { label: 'Newest Arrivals', value: 'newest' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleSortSelect(opt.value)}
                  className={`text-left text-sm py-1.5 px-2.5 rounded-md transition-all cursor-pointer ${
                    sortParam === opt.value
                      ? 'bg-neutral-100 font-semibold text-charcoal-900'
                      : 'text-neutral-500 hover:bg-neutral-50 hover:text-charcoal-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {(searchQuery || categoryParam !== 'All' || sortParam !== 'default') && (
            <>
              <hr className="border-neutral-100" />
              <button
                onClick={handleResetFilters}
                className="w-full flex items-center justify-center gap-2 border border-dashed border-neutral-300 hover:border-charcoal-900 hover:bg-neutral-50 text-neutral-500 hover:text-charcoal-900 text-xs font-semibold py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            </>
          )}
        </aside>

        {/* Right Side: Products Grid */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Quick Sort Display (Desktop Header) */}
          <div className="hidden lg:flex justify-between items-center bg-white border border-neutral-100/80 px-4 py-2.5 rounded-lg text-xs">
            <span className="text-neutral-400">
              Showing {filteredProducts.length} of {products.length} results
            </span>
            <div className="flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400" />
              <span className="text-neutral-500 font-medium pl-1">Sort:</span>
              <select
                value={sortParam}
                onChange={(e) => handleSortSelect(e.target.value)}
                className="bg-transparent border-none focus:outline-none font-semibold text-charcoal-900 cursor-pointer pr-1"
              >
                <option value="default">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          {/* Grid Render */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {[...Array(6)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="text-center py-20 bg-white rounded-xl border border-neutral-100 space-y-4">
              <SlidersHorizontal className="w-10 h-10 text-neutral-300 mx-auto" />
              <div className="space-y-1">
                <h3 className="font-semibold text-charcoal-900 text-base">No products match filters</h3>
                <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                  Try adjusting your search keywords, category tags, or reset all active filters.
                </p>
              </div>
              <button
                onClick={handleResetFilters}
                className="bg-charcoal-900 hover:bg-neutral-800 text-white text-xs font-semibold py-2 px-6 rounded-lg transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Slide-over Panel */}
      <AnimatePresence>
        {showMobileFilters && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              className="fixed inset-0 bg-black z-50 lg:hidden"
            />
            {/* Filter Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 inset-x-0 bg-white z-50 rounded-t-2xl p-6 shadow-2xl flex flex-col gap-6 max-h-[85vh] overflow-y-auto lg:hidden"
            >
              <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
                <span className="font-bold text-charcoal-900 text-sm tracking-wider uppercase">Filter Products</span>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="text-neutral-500 hover:text-charcoal-900 font-semibold text-xs cursor-pointer"
                >
                  Close
                </button>
              </div>

              {/* Categories */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
                  Categories
                </h3>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategorySelect(cat)}
                      className={`text-xs py-2 px-3.5 rounded-lg border transition-all cursor-pointer ${
                        categoryParam === cat
                          ? 'bg-charcoal-900 border-charcoal-900 text-white font-semibold'
                          : 'bg-white border-neutral-200 text-neutral-600 hover:border-neutral-400'
                      }`}
                    >
                      {cat} {cat !== 'All' ? 's' : ''}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sorting */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-charcoal-900">
                  Sort By
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Featured', value: 'default' },
                    { label: 'Price: Low-High', value: 'price-asc' },
                    { label: 'Price: High-Low', value: 'price-desc' },
                    { label: 'Newest Arrivals', value: 'newest' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleSortSelect(opt.value)}
                      className={`text-xs py-2 px-3 rounded-lg border text-center transition-all cursor-pointer ${
                        sortParam === opt.value
                          ? 'bg-charcoal-900 border-charcoal-900 text-white font-semibold'
                          : 'bg-white border-neutral-200 text-neutral-600 hover:border-neutral-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-neutral-100">
                <button
                  onClick={handleResetFilters}
                  className="flex-1 border border-neutral-200 hover:bg-neutral-50 text-neutral-600 text-xs font-semibold py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="flex-1 bg-charcoal-900 hover:bg-neutral-800 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
