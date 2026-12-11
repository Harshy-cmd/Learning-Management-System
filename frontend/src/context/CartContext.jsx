import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const calculateGuestTotals = (items) => {
  const subtotal = Number(
    items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0).toFixed(2)
  );
  const shipping = items.length === 0 ? 0 : subtotal >= 100 ? 0 : 8;
  const total = Number((subtotal + shipping).toFixed(2));
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  return { items, itemCount, subtotal, shipping, total };
};

const getCartKey = (userId) => (userId ? `learnsphere-cart-${userId}` : 'learnsphere-cart-guest');

export const CartProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [cart, setCart] = useState({
    items: [],
    itemCount: 0,
    subtotal: 0,
    shipping: 0,
    total: 0
  });
  const [loading, setLoading] = useState(false);

  const persistCartLocally = useCallback((userId, nextCart) => {
    try {
      localStorage.setItem(getCartKey(userId), JSON.stringify(nextCart.items || []));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const refreshCart = useCallback(async () => {
    if (!user || !token) {
      try {
        const raw = localStorage.getItem(getCartKey(null));
        const parsed = raw ? JSON.parse(raw) : [];
        setCart(calculateGuestTotals(Array.isArray(parsed) ? parsed : []));
      } catch {
        setCart(calculateGuestTotals([]));
      }
      return;
    }

    setLoading(true);
    try {
      // If guest items exist, sync them into the authenticated user's cart once
      const guestRaw = localStorage.getItem(getCartKey(null));
      const guestItems = guestRaw ? JSON.parse(guestRaw) : [];
      if (Array.isArray(guestItems) && guestItems.length > 0) {
        for (const item of guestItems) {
          await api.post('/cart', { productId: item.productId, quantity: item.quantity }).catch(() => {});
        }
        localStorage.removeItem(getCartKey(null));
      }

      const response = await api.get('/cart');
      setCart(response.data);
      persistCartLocally(user.id, response.data);
    } catch {
      const cached = localStorage.getItem(getCartKey(user.id));
      const parsed = cached ? JSON.parse(cached) : [];
      setCart(calculateGuestTotals(Array.isArray(parsed) ? parsed : []));
    } finally {
      setLoading(false);
    }
  }, [user, token, persistCartLocally]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(async (product, quantity = 1) => {
    const qty = Math.max(1, Number(quantity) || 1);

    if (user && token) {
      const response = await api.post('/cart', { productId: product.id, quantity: qty });
      setCart(response.data);
      persistCartLocally(user.id, response.data);
      return response.data;
    }

    setCart((prev) => {
      const existing = prev.items.find((item) => item.productId === product.id);
      const maxStock = Math.max(1, product.stock || 99);
      const nextItems = existing
        ? prev.items.map((item) =>
            item.productId === product.id
              ? {
                  ...item,
                  quantity: Math.min(maxStock, item.quantity + qty),
                  lineTotal: Number((Number(product.price) * Math.min(maxStock, item.quantity + qty)).toFixed(2))
                }
              : item
          )
        : [
            ...prev.items,
            {
              productId: product.id,
              name: product.name,
              category: product.category,
              price: Number(product.price),
              image: product.image,
              stock: product.stock,
              quantity: Math.min(maxStock, qty),
              lineTotal: Number((Number(product.price) * Math.min(maxStock, qty)).toFixed(2))
            }
          ];
      const next = calculateGuestTotals(nextItems);
      persistCartLocally(null, next);
      return next;
    });
    return null;
  }, [user, token, persistCartLocally]);

  const updateQuantity = useCallback(async (productId, quantity) => {
    if (user && token) {
      const response = await api.put(`/cart/${productId}`, { quantity });
      setCart(response.data);
      persistCartLocally(user.id, response.data);
      return response.data;
    }

    setCart((prev) => {
      const nextItems = quantity <= 0
        ? prev.items.filter((item) => item.productId !== productId)
        : prev.items.map((item) =>
            item.productId === productId
              ? {
                  ...item,
                  quantity: Math.min(Math.max(1, quantity), Math.max(1, item.stock || 99)),
                  lineTotal: Number((Number(item.price) * Math.min(Math.max(1, quantity), Math.max(1, item.stock || 99))).toFixed(2))
                }
              : item
          );
      const next = calculateGuestTotals(nextItems);
      persistCartLocally(null, next);
      return next;
    });
    return null;
  }, [user, token, persistCartLocally]);

  const removeFromCart = useCallback(async (productId) => {
    if (user && token) {
      const response = await api.delete(`/cart/${productId}`);
      setCart(response.data);
      persistCartLocally(user.id, response.data);
      return response.data;
    }

    setCart((prev) => {
      const next = calculateGuestTotals(prev.items.filter((item) => item.productId !== productId));
      persistCartLocally(null, next);
      return next;
    });
    return null;
  }, [user, token, persistCartLocally]);

  const clearCart = useCallback(async () => {
    if (user && token) {
      const response = await api.delete('/cart');
      setCart(response.data);
      persistCartLocally(user.id, response.data);
      return response.data;
    }

    const empty = calculateGuestTotals([]);
    setCart(empty);
    persistCartLocally(null, empty);
    return empty;
  }, [user, token, persistCartLocally]);

  const value = useMemo(
    () => ({
      ...cart,
      loading,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      refreshCart
    }),
    [cart, loading, addToCart, updateQuantity, removeFromCart, clearCart, refreshCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
