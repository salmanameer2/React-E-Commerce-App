import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe } from 'lucide-react';
import { useToast } from './Toast';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    showToast('Successfully subscribed to our newsletter!', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-neutral-warm-100 border-t border-neutral-warm-200 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Logo & Info */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="text-xl font-bold tracking-tight text-charcoal-900">
              ESSENTIALS<span className="text-neutral-400">.</span>
            </Link>
            <p className="text-sm text-neutral-500 max-w-xs">
              Premium minimal clothing and lifestyle accessories designed for everyday utility and comfort.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="text-neutral-400 hover:text-charcoal-900 transition-colors" aria-label="Twitter">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a href="#" className="text-neutral-400 hover:text-charcoal-900 transition-colors" aria-label="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="text-neutral-400 hover:text-charcoal-900 transition-colors" aria-label="Facebook">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-900 mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="text-neutral-500 hover:text-charcoal-900 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products?category=T-Shirt" className="text-neutral-500 hover:text-charcoal-900 transition-colors">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link to="/products?category=Sweater" className="text-neutral-500 hover:text-charcoal-900 transition-colors">
                  Sweaters
                </Link>
              </li>
              <li>
                <Link to="/products?category=Polo" className="text-neutral-500 hover:text-charcoal-900 transition-colors">
                  Polos
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-900 mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-neutral-500 hover:text-charcoal-900 transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-500 hover:text-charcoal-900 transition-colors">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-500 hover:text-charcoal-900 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-500 hover:text-charcoal-900 transition-colors">
                  Size Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-900 mb-4">Stay Updated</h4>
            <p className="text-sm text-neutral-500">
              Subscribe to receive updates on collections, private sales, and editorials.
            </p>
            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-white text-sm text-neutral-800 placeholder-neutral-400 px-4 py-3 rounded-lg border border-neutral-200 focus:outline-none focus:border-charcoal-950 focus:ring-1 focus:ring-charcoal-950 transition-all pr-12"
                required
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 bg-charcoal-900 hover:bg-neutral-800 text-white rounded-md px-3 flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <hr className="border-neutral-warm-200 my-8" />

        {/* Bottom copyright info */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-400">
          <div>
            &copy; {new Date().getFullYear()} Essentials By Salman@WebX4U. All rights reserved.
          </div>
          <div className="flex gap-4 items-center">
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" /> Pakistan (PKR)
            </span>
            <a href="#" className="hover:text-charcoal-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-charcoal-900 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
