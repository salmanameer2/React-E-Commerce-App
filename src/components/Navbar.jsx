import React, { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { cartCount, wishlist, searchQuery, setSearchQuery } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    // If not on products page, redirect to products page
    if (location.pathname !== '/products') {
      navigate('/products');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate('/products');
    setSearchOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-neutral-100 glassmorphism transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          
          {/* Mobile Hamburguer Menu */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-neutral-600 hover:text-charcoal-900 transition-colors p-1"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <div className="flex-1 md:flex-none">
            <Link to="/" className="text-xl font-bold tracking-tight text-charcoal-900 block select-none">
              ESSENTIALS<span className="text-neutral-400">.</span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `transition-colors duration-200 relative py-1 ${isActive ? 'text-charcoal-900 font-semibold' : 'text-neutral-500 hover:text-charcoal-900'}`
              }
            >
              {({ isActive }) => (
                <>
                  Home
                  {isActive && <motion.span layoutId="nav-underline" className="absolute left-0 right-0 bottom-0 h-[2px] bg-charcoal-900 rounded-full" />}
                </>
              )}
            </NavLink>
            <NavLink 
              to="/products" 
              className={({ isActive }) => 
                `transition-colors duration-200 relative py-1 ${isActive ? 'text-charcoal-900 font-semibold' : 'text-neutral-500 hover:text-charcoal-900'}`
              }
            >
              {({ isActive }) => (
                <>
                  Shop
                  {isActive && <motion.span layoutId="nav-underline" className="absolute left-0 right-0 bottom-0 h-[2px] bg-charcoal-900 rounded-full" />}
                </>
              )}
            </NavLink>
          </nav>

          {/* Search bar & Badges section */}
          <div className="flex items-center gap-2 sm:gap-4 ml-auto">
            
            {/* Search Toggle / Input */}
            <form onSubmit={handleSearchSubmit} className="relative hidden sm:flex items-center">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="bg-neutral-100 hover:bg-neutral-200/60 focus:bg-white text-xs px-3 py-1.5 pl-8 rounded-full border border-transparent focus:border-neutral-200 focus:outline-none transition-all duration-200 w-44 focus:w-60 text-neutral-800"
              />
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 pointer-events-none" />
            </form>

            <button 
              onClick={() => setSearchOpen(!searchOpen)} 
              className="sm:hidden text-neutral-600 hover:text-charcoal-900 transition-colors p-1"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Link */}
            <Link 
              to="/wishlist" 
              className="text-neutral-600 hover:text-charcoal-900 transition-colors p-1.5 relative rounded-full hover:bg-neutral-100"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-neutral-900 border border-white rounded-full animate-pulse" />
              )}
            </Link>

            {/* Cart Link */}
            <Link 
              to="/cart" 
              className="text-neutral-600 hover:text-charcoal-900 transition-colors p-1.5 relative rounded-full hover:bg-neutral-100"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <motion.span 
                  key={cartCount}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-charcoal-900 text-[10px] text-white font-bold flex items-center justify-center rounded-full border border-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>
          </div>
        </div>

        {/* Small Screen Mobile Search Bar Dropdown */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-white border-b border-neutral-100 sm:hidden"
            >
              <form onSubmit={handleSearchSubmit} className="px-6 py-3 flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full bg-neutral-100 px-3 py-2 pl-9 rounded-lg border-none focus:outline-none focus:ring-1 focus:ring-charcoal-900 text-sm"
                    autoFocus
                  />
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                <button 
                  type="submit" 
                  className="bg-charcoal-900 text-white px-3.5 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors"
                >
                  Go
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 md:hidden"
            />
            {/* Drawer Content */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-72 bg-white z-50 flex flex-col p-6 shadow-2xl md:hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="font-bold tracking-tight text-charcoal-900">NAVIGATION</span>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-neutral-600 hover:text-charcoal-900 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Drawer Links */}
              <nav className="flex flex-col gap-5 text-lg font-medium">
                <Link 
                  to="/" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-charcoal-900 transition-colors flex items-center justify-between border-b border-neutral-100 pb-2"
                >
                  <span>Home</span>
                  <ArrowRight className="w-4 h-4 text-neutral-300" />
                </Link>
                <Link 
                  to="/products" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-charcoal-900 transition-colors flex items-center justify-between border-b border-neutral-100 pb-2"
                >
                  <span>Shop All Products</span>
                  <ArrowRight className="w-4 h-4 text-neutral-300" />
                </Link>
              </nav>

              {/* Footer inside mobile menu */}
              <div className="mt-auto pt-6 border-t border-neutral-100 text-xs text-neutral-400 space-y-1">
                <p>&copy; {new Date().getFullYear()} Essentials Store.</p>
                <p>Minimalism meets high-utility apparel.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
