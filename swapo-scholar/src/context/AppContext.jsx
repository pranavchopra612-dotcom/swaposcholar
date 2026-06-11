import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('swapoCart') || '[]'); } catch { return []; }
  });
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('swapoWishlist') || '[]'); } catch { return []; }
  });
  const [darkMode, setDarkMode] = useState(() => {
    try { return JSON.parse(localStorage.getItem('swapoDarkMode') || 'false'); } catch { return false; }
  });
  const [toast, setToast] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('swapoCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('swapoWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('swapoDarkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const addToCart = useCallback((book) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === book.id);
      if (existing) {
        return prev.map(item =>
          item.id === book.id ? { ...item, quantity: Math.min(item.quantity + 1, book.stock) } : item
        );
      }
      return [...prev, { ...book, quantity: 1 }];
    });
    showToast(`${book.title} added to cart!`);
  }, [showToast]);

  const removeFromCart = useCallback((bookId) => {
    setCart(prev => prev.filter(item => item.id !== bookId));
  }, []);

  const updateQuantity = useCallback((bookId, delta) => {
    setCart(prev => prev.map(item =>
      item.id === bookId
        ? { ...item, quantity: Math.max(1, Math.min(item.quantity + delta, item.stock)) }
        : item
    ));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback((book) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === book.id);
      if (exists) {
        showToast('Removed from wishlist', 'info');
        return prev.filter(item => item.id !== book.id);
      }
      showToast('Added to wishlist!', 'success');
      return [...prev, book];
    });
  }, [showToast]);

  const isInWishlist = useCallback((bookId) => {
    return wishlist.some(item => item.id === bookId);
  }, [wishlist]);

  const isInCart = useCallback((bookId) => {
    return cart.some(item => item.id === bookId);
  }, [cart]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <AppContext.Provider value={{
      cart, wishlist, darkMode, toast, searchQuery,
      setDarkMode, setSearchQuery, showToast,
      addToCart, removeFromCart, updateQuantity, clearCart,
      toggleWishlist, isInWishlist, isInCart,
      cartTotal, cartCount, wishlistCount,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
