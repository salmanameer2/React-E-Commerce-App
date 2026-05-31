import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import products from '../products';
import ProductCard from '../components/ProductCard';
import { motion } from 'framer-motion';
import heroBg from '../assets/hero.jpg';
import bannerBg from '../assets/product5_black_1.jpg';

export default function Home() {
  // Get featured products (e.g. first 4 products)
  const featuredProducts = products.slice(0, 4);

  // Get categories dynamically
  const categories = ['All', 'T-Shirt', 'Sweater', 'Polo', 'Denim'];

  return (
    <div className="space-y-16 md:space-y-24">
      {/* 1. Hero Section */}
      <section
        className="relative rounded-2xl md:rounded-3xl overflow-hidden py-12 px-6 sm:px-12 md:py-20 lg:py-24"
        style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        {/* Dark overlay for text readability over the image */}
        <div className="absolute inset-0 bg-charcoal-900/60 backdrop-blur-sm" />

        <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">


          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05] mx-auto drop-shadow-sm">
            Essentials for your everyday wardrobe.
          </h1>

          <p className="text-base sm:text-lg text-neutral-200 max-w-lg mx-auto font-light leading-relaxed drop-shadow-sm">
            Carefully curated essentials designed with ultimate simplicity, premium materials, and durable fits that outlast seasons.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2 justify-center">
            <Link
              to="/products"
              className="bg-white hover:bg-neutral-100 text-black font-bold py-3 px-7 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-colors"
              style={{ color: '#000000' }}
            >
              Shop Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Value Props Section */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left border-y border-neutral-warm-200/60 py-10">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
          <div className="p-3 bg-neutral-warm-100 rounded-xl border border-neutral-warm-200/40 text-charcoal-900">
            <Truck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-sm text-charcoal-900">Complimentary Shipping</h3>
            <p className="text-xs text-neutral-500 leading-normal">On all domestic orders over PKR 150. Tracked shipping worldwide.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
          <div className="p-3 bg-neutral-warm-100 rounded-xl border border-neutral-warm-200/40 text-charcoal-900">
            <RefreshCw className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-sm text-charcoal-900">Flexible Returns</h3>
            <p className="text-xs text-neutral-500 leading-normal">Complimentary returns or exchanges within 30 days of purchase.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
          <div className="p-3 bg-neutral-warm-100 rounded-xl border border-neutral-warm-200/40 text-charcoal-900">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-semibold text-sm text-charcoal-900">Sustainable Quality</h3>
            <p className="text-xs text-neutral-500 leading-normal">Made using organically sourced fabrics designed for durability.</p>
          </div>
        </div>
      </section>

      {/* 3. Shop by Category */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal-900">Shop by Category</h2>
          <p className="text-sm text-neutral-400 max-w-md mx-auto">Explore our range of premium staples optimized for style and fit.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((category) => {
            // Mapping for background aesthetics
            const displayTitle = category === 'All' ? 'View All' : category + 's';
            const categoryUrl = category === 'All' ? '/products' : `/products?category=${category}`;

            return (
              <Link
                key={category}
                to={categoryUrl}
                className="group relative bg-white border border-neutral-100 rounded-xl p-6 text-center shadow-sm hover:shadow-premium-hover card-hover-effect flex flex-col justify-center items-center h-28"
              >
                <span className="text-sm font-semibold text-charcoal-800 group-hover:text-charcoal-900 group-hover:underline transition-all">
                  {displayTitle}
                </span>
                <span className="text-[10px] uppercase font-bold text-neutral-300 group-hover:text-neutral-400 mt-1.5 transition-colors">
                  Staples
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-4 border-b border-neutral-warm-200/60 pb-4">
          <div className="text-center sm:text-left space-y-1">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-charcoal-900">Featured Staples</h2>
            <p className="text-sm text-neutral-400">Our signature designs and client favorites, updated weekly.</p>
          </div>
          <Link
            to="/products"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal-900 hover:opacity-80 transition-opacity"
          >
            Explore all products
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Promotional Banner CTA */}
      <section
        className="relative rounded-2xl overflow-hidden bg-neutral-900 text-white py-16 px-6 sm:px-12 md:py-24 lg:py-32 text-center space-y-8"
        style={{ backgroundImage: `url(${bannerBg})`, backgroundSize: 'cover', backgroundPosition: 'center 40%' }}
      >
        {/* Dark overlay to ensure white text remains legible over the background image */}
        <div className="absolute inset-0 bg-charcoal-900/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(50,50,50,0.5),rgba(0,0,0,0))] opacity-40 pointer-events-none" />

        <div className="max-w-2xl mx-auto space-y-4 relative z-10">
          <span className="text-xs uppercase font-bold tracking-widest text-neutral-300 drop-shadow-sm">Seasonal Banner</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white drop-shadow-md">Enjoy 15% off your first purchase.</h2>
          <p className="text-neutral-200 font-light text-sm sm:text-base leading-relaxed drop-shadow-sm">
            Create an account or sign up to our mailing list to receive your promotional discount code, along with news on private sales and product launches.
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              to="/products"
              className="bg-white hover:bg-neutral-100 text-black font-bold text-sm px-6 py-3 rounded-lg shadow-lg transition-colors cursor-pointer"
              style={{ color: '#000000' }}
            >
              Shop Collection
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
