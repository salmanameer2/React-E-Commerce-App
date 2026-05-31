import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';
import { formatPrice, parsePrice } from '../utils/helpers';
import { 
  Trash2, 
  ShoppingBag, 
  ArrowLeft, 
  Minus, 
  Plus, 
  CreditCard,
  CheckCircle,
  Percent
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Cart() {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    clearCart,
    cartSubtotal, 
    cartTax, 
    cartShipping, 
    cartTotal 
  } = useCart();
  
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const getImageUrl = (path) => {
    if (!path) return '';
    return path.startsWith('/') ? path : `/${path}`;
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'WELCOME15') {
      setPromoDiscount(cartSubtotal * 0.15);
      setPromoApplied(true);
      showToast('Promo code WELCOME15 applied! (15% Off)', 'success');
    } else {
      showToast('Invalid promo code. Try "WELCOME15"', 'error');
    }
  };

  const handleRemoveItem = (itemId, title) => {
    removeFromCart(itemId);
    showToast(`Removed ${title} from cart.`, 'info');
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      showToast('Order placed successfully!', 'success');
      clearCart();
    }, 2000);
  };

  const finalTotal = cartTotal - promoDiscount;

  if (checkoutComplete) {
    return (
      <div className="max-w-md mx-auto text-center py-16 space-y-6">
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto text-green-600 border border-neutral-200">
          <CheckCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-charcoal-900">Thank you for your order!</h2>
          <p className="text-sm text-neutral-500">
            Your simulated payment was processed successfully. A confirmation email and tracking link have been dispatched.
          </p>
        </div>
        <div className="pt-2">
          <button
            onClick={() => navigate('/')}
            className="w-full bg-charcoal-900 hover:bg-neutral-800 text-white font-semibold py-3 rounded-xl transition-colors cursor-pointer text-sm"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 max-w-md mx-auto space-y-6">
        <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto text-neutral-400 border border-neutral-200">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-charcoal-900">Your Shopping Cart is Empty</h2>
          <p className="text-sm text-neutral-400">
            Looks like you haven't added anything to your cart yet. Explore our collection of premium staples.
          </p>
        </div>
        <div className="pt-2">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-charcoal-900 hover:bg-neutral-800 text-white font-medium py-3 px-8 rounded-xl shadow-sm transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-left">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-charcoal-900 mb-1">
          Your Shopping Cart
        </h1>
        <p className="text-sm text-neutral-400">
          Review your items and complete checkout.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl border border-neutral-100 p-4 sm:p-6 divide-y divide-neutral-100">
            {cart.map((item) => {
              const itemPrice = parsePrice(item.product.price);
              const colorVariant = item.product.colors?.find(c => c.name === item.selectedColor) || item.product.colors?.[0] || {};
              const imagePath = colorVariant.mainImage || item.product.colors?.[0]?.mainImage || '';
              
              return (
                <div key={item.cartItemId} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                  {/* Item Image */}
                  <Link 
                    to={`/product/${item.product.id}`}
                    className="w-20 h-24 sm:w-24 sm:h-28 bg-neutral-100 rounded-lg overflow-hidden border border-neutral-100 flex-shrink-0"
                  >
                    <img 
                      src={getImageUrl(imagePath)} 
                      alt={item.product.title} 
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  {/* Item Info */}
                  <div className="flex-grow flex flex-col justify-between min-w-0">
                    <div className="space-y-1">
                      <div className="flex justify-between items-start gap-2">
                        <Link 
                          to={`/product/${item.product.id}`}
                          className="font-medium text-charcoal-900 hover:text-neutral-600 transition-colors text-sm sm:text-base line-clamp-1"
                        >
                          {item.product.title}
                        </Link>
                        <span className="font-semibold text-charcoal-900 text-sm sm:text-base whitespace-nowrap">
                          {formatPrice(itemPrice * item.quantity)}
                        </span>
                      </div>
                      
                      {/* Variant tags */}
                      <div className="flex gap-2.5 text-xs text-neutral-400 font-medium">
                        <span>Color: <strong className="text-neutral-500">{item.selectedColor}</strong></span>
                        <span>&bull;</span>
                        <span>Size: <strong className="text-neutral-500">{item.selectedSize}</strong></span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2">
                      {/* Quantity Modifier */}
                      <div className="flex items-center bg-neutral-50 rounded-lg border border-neutral-200/40 h-8">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="px-2 h-full flex items-center justify-center text-neutral-400 hover:text-charcoal-900 transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold text-charcoal-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="px-2 h-full flex items-center justify-center text-neutral-400 hover:text-charcoal-900 transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => handleRemoveItem(item.cartItemId, item.product.title)}
                        className="text-neutral-400 hover:text-red-500 transition-colors flex items-center gap-1 text-xs font-medium cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Row */}
          <div className="flex justify-between items-center px-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-semibold text-charcoal-900 hover:opacity-85 transition-opacity"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Continue Shopping
            </Link>
            <button
              onClick={() => {
                clearCart();
                showToast('Shopping cart cleared', 'info');
              }}
              className="text-xs font-semibold text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
            >
              Clear Entire Cart
            </button>
          </div>
        </div>

        {/* Right Side: Order Summary Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-neutral-100 p-6 space-y-6 shadow-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-charcoal-900">
              Order Summary
            </h3>

            {/* Calculations breakdown */}
            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between text-neutral-500">
                <span>Subtotal</span>
                <span className="font-medium text-charcoal-900">{formatPrice(cartSubtotal)}</span>
              </div>
              
              {promoApplied && (
                <div className="flex justify-between text-green-600">
                  <span className="flex items-center gap-1"><Percent className="w-3.5 h-3.5" /> Discount (15% Promo)</span>
                  <span className="font-semibold">-{formatPrice(promoDiscount)}</span>
                </div>
              )}

              <div className="flex justify-between text-neutral-500">
                <span>Estimated Shipping</span>
                <span className="font-medium text-charcoal-900">
                  {cartShipping === 0 ? (
                    <strong className="text-green-600 font-semibold uppercase text-xs">Free</strong>
                  ) : (
                    formatPrice(cartShipping)
                  )}
                </span>
              </div>

              <div className="flex justify-between text-neutral-500">
                <span>Estimated Sales Tax (8%)</span>
                <span className="font-medium text-charcoal-900">{formatPrice(cartTax)}</span>
              </div>

              {cartShipping > 0 && (
                <p className="text-[10px] text-neutral-400 font-medium">
                  Add <strong className="text-neutral-500">{formatPrice(150 - cartSubtotal)}</strong> more for free shipping.
                </p>
              )}

              <hr className="border-neutral-100 pt-1" />

              <div className="flex justify-between font-bold text-charcoal-900 text-base">
                <span>Total Amount</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
            </div>

            {/* Promo Code Box */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <input
                type="text"
                placeholder="Promo: WELCOME15"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                disabled={promoApplied}
                className="flex-1 bg-neutral-50 text-xs px-3 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:border-charcoal-900 focus:ring-1 focus:ring-charcoal-900 disabled:opacity-50 text-neutral-800"
              />
              <button
                type="submit"
                disabled={promoApplied || !promoCode}
                className="bg-neutral-100 hover:bg-neutral-200 text-charcoal-900 disabled:opacity-50 font-semibold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Apply
              </button>
            </form>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full bg-charcoal-900 hover:bg-neutral-800 text-white font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-75 text-sm"
            >
              <CreditCard className="w-4 h-4" />
              {isCheckingOut ? 'Processing Payment...' : 'Proceed to Checkout'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
