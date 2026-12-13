import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import { useCart } from './hooks/useCart';

export default function App() {
  const [selectedColor, setSelectedColor] = useState('cloud-white');
  const cartHook = useCart();

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#F7F7F4] text-[#171717]">
        <Header
          totalItems={cartHook.totalItems}
          wishlistCount={cartHook.wishlist.length}
          onOpenCart={() => cartHook.setIsDrawerOpen(true)}
        />

        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  selectedColor={selectedColor}
                  onSelectColor={setSelectedColor}
                  cartHook={cartHook}
                />
              }
            />
            <Route
              path="/product"
              element={
                <ProductPage
                  selectedColor={selectedColor}
                  onSelectColor={setSelectedColor}
                  cartHook={cartHook}
                />
              }
            />
            <Route
              path="/cart"
              element={
                <CartPage
                  cartHook={cartHook}
                  onSelectColor={setSelectedColor}
                />
              }
            />
            <Route
              path="*"
              element={
                <Home
                  selectedColor={selectedColor}
                  onSelectColor={setSelectedColor}
                  cartHook={cartHook}
                />
              }
            />
          </Routes>
        </div>

        <Footer />

        <CartDrawer
          isOpen={cartHook.isDrawerOpen}
          onClose={() => cartHook.setIsDrawerOpen(false)}
          cartItems={cartHook.cartItems}
          subtotal={cartHook.subtotal}
          totalSavings={cartHook.totalSavings}
          onUpdateQuantity={cartHook.updateQuantity}
          onRemoveItem={cartHook.removeFromCart}
        />
      </div>
    </BrowserRouter>
  );
}
