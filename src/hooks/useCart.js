import { useState, useEffect, useCallback } from 'react';
import { COLOR_VARIANTS, PRODUCT_INFO } from '../data/productData';

const CART_STORAGE_KEY = 'soniq_air_pro_cart_v1';
const WISHLIST_STORAGE_KEY = 'soniq_air_pro_wishlist_v1';

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function useCart() {
  const [cartItems, setCartItems] = useState(() => readStorage(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_STORAGE_KEY, []));
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedToast, setLastAddedToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  const addToCart = useCallback((colorId, quantity = 1, openDrawer = false) => {
    const variant = COLOR_VARIANTS[colorId] || COLOR_VARIANTS['cloud-white'];
    setCartItems((prev) => {
      const existing = prev.find((item) => item.colorId === variant.id);
      if (existing) {
        return prev.map((item) =>
          item.colorId === variant.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: `${PRODUCT_INFO.name.toLowerCase().replace(/\s+/g, '-')}-${variant.id}`,
          productName: PRODUCT_INFO.name,
          brand: PRODUCT_INFO.brand,
          colorId: variant.id,
          colorName: variant.name,
          swatch: variant.swatch,
          price: PRODUCT_INFO.price,
          originalPrice: PRODUCT_INFO.originalPrice,
          quantity,
        },
      ];
    });

    setLastAddedToast({
      id: Date.now(),
      colorName: variant.name,
      swatch: variant.swatch,
      quantity,
    });

    if (openDrawer) {
      setIsDrawerOpen(true);
    }
  }, []);

  const updateQuantity = useCallback((colorId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.colorId === colorId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((colorId) => {
    setCartItems((prev) => prev.filter((item) => item.colorId !== colorId));
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const toggleWishlist = useCallback((colorId) => {
    const variant = COLOR_VARIANTS[colorId] || COLOR_VARIANTS['cloud-white'];
    setWishlist((prev) => {
      const exists = prev.some((w) => w.colorId === variant.id);
      if (exists) {
        return prev.filter((w) => w.colorId !== variant.id);
      }
      return [
        ...prev,
        {
          colorId: variant.id,
          colorName: variant.name,
          swatch: variant.swatch,
          productName: PRODUCT_INFO.name,
          price: PRODUCT_INFO.price,
          addedAt: new Date().toISOString(),
        },
      ];
    });
  }, []);

  const isWishlisted = useCallback(
    (colorId) => wishlist.some((w) => w.colorId === colorId),
    [wishlist]
  );

  const dismissToast = useCallback(() => {
    setLastAddedToast(null);
  }, []);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const originalSubtotal = cartItems.reduce(
    (sum, item) => sum + item.originalPrice * item.quantity,
    0
  );
  const totalSavings = Math.max(0, originalSubtotal - subtotal);

  return {
    cartItems,
    wishlist,
    totalItems,
    subtotal,
    originalSubtotal,
    totalSavings,
    isDrawerOpen,
    setIsDrawerOpen,
    lastAddedToast,
    dismissToast,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
  };
}
