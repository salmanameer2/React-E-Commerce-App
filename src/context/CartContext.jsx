import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Create context
const CartContext = createContext();

// Initial state
const initialState = {
  cart: JSON.parse(localStorage.getItem('cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('wishlist')) || [],
  searchQuery: '',
  selectedCategory: 'All',
  sortBy: 'default',
};

// Reducer function
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { product, quantity, selectedColor, selectedSize } = action.payload;
      const cartItemId = `${product.id}-${selectedColor || 'default'}-${selectedSize || 'default'}`;
      
      const existingItemIndex = state.cart.findIndex(item => item.cartItemId === cartItemId);
      
      let newCart;
      if (existingItemIndex > -1) {
        newCart = state.cart.map((item, idx) => 
          idx === existingItemIndex 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newCart = [
          ...state.cart,
          {
            cartItemId,
            product,
            quantity,
            selectedColor: selectedColor || product.colors?.[0]?.name || 'default',
            selectedSize: selectedSize || product.colors?.[0]?.sizes?.[0] || 'default',
          }
        ];
      }
      return { ...state, cart: newCart };
    }

    case 'REMOVE_FROM_CART': {
      const newCart = state.cart.filter(item => item.cartItemId !== action.payload);
      return { ...state, cart: newCart };
    }

    case 'UPDATE_QUANTITY': {
      const { cartItemId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter(item => item.cartItemId !== cartItemId)
        };
      }
      const newCart = state.cart.map(item => 
        item.cartItemId === cartItemId 
          ? { ...item, quantity }
          : item
      );
      return { ...state, cart: newCart };
    }

    case 'CLEAR_CART':
      return { ...state, cart: [] };

    case 'TOGGLE_WISHLIST': {
      const product = action.payload;
      const isAlreadyInWishlist = state.wishlist.some(item => item.id === product.id);
      
      const newWishlist = isAlreadyInWishlist
        ? state.wishlist.filter(item => item.id !== product.id)
        : [...state.wishlist, product];
        
      return { ...state, wishlist: newWishlist };
    }

    case 'MOVE_TO_CART': {
      const product = action.payload;
      const defaultColor = product.colors?.[0]?.name || 'default';
      const defaultSize = product.colors?.[0]?.sizes?.[0] || 'default';
      const cartItemId = `${product.id}-${defaultColor}-${defaultSize}`;
      
      // Remove from wishlist
      const newWishlist = state.wishlist.filter(item => item.id !== product.id);
      
      // Add to cart
      const existingItemIndex = state.cart.findIndex(item => item.cartItemId === cartItemId);
      let newCart;
      if (existingItemIndex > -1) {
        newCart = state.cart.map((item, idx) => 
          idx === existingItemIndex 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newCart = [
          ...state.cart,
          {
            cartItemId,
            product,
            quantity: 1,
            selectedColor: defaultColor,
            selectedSize: defaultSize,
          }
        ];
      }
      
      return {
        ...state,
        wishlist: newWishlist,
        cart: newCart,
      };
    }

    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };

    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload };

    case 'SET_SORT_BY':
      return { ...state, sortBy: action.payload };

    default:
      return state;
  }
}

// Provider Component
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.cart));
  }, [state.cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
  }, [state.wishlist]);

  // Derived Values
  const cartCount = state.cart.reduce((total, item) => total + item.quantity, 0);
  
  // Calculate pricing
  const parsePrice = (priceStr) => {
    if (typeof priceStr === 'number') return priceStr;
    if (!priceStr) return 0;
    return parseFloat(priceStr.replace(/[^0-9.]/g, '')) || 0;
  };

  const cartSubtotal = state.cart.reduce((total, item) => {
    const itemPrice = parsePrice(item.product.price);
    return total + (itemPrice * item.quantity);
  }, 0);

  const cartTax = cartSubtotal * 0.08; // 8% Tax
  const cartShipping = cartSubtotal > 150 || cartSubtotal === 0 ? 0 : 15; // Free shipping over PKR 150
  const cartTotal = cartSubtotal + cartTax + cartShipping;

  return (
    <CartContext.Provider value={{
      ...state,
      cartCount,
      cartSubtotal,
      cartTax,
      cartShipping,
      cartTotal,
      addToCart: (product, quantity = 1, color = '', size = '') => {
        dispatch({ type: 'ADD_TO_CART', payload: { product, quantity, selectedColor: color, selectedSize: size } });
      },
      removeFromCart: (cartItemId) => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: cartItemId });
      },
      updateQuantity: (cartItemId, quantity) => {
        dispatch({ type: 'UPDATE_QUANTITY', payload: { cartItemId, quantity } });
      },
      clearCart: () => {
        dispatch({ type: 'CLEAR_CART' });
      },
      toggleWishlist: (product) => {
        dispatch({ type: 'TOGGLE_WISHLIST', payload: product });
      },
      moveToCart: (product) => {
        dispatch({ type: 'MOVE_TO_CART', payload: product });
      },
      setSearchQuery: (query) => {
        dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
      },
      setCategory: (category) => {
        dispatch({ type: 'SET_CATEGORY', payload: category });
      },
      setSortBy: (sort) => {
        dispatch({ type: 'SET_SORT_BY', payload: sort });
      }
    }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook to use the context
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
