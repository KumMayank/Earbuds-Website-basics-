import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Plus,
  Minus,
  Trash2,
  Heart,
  ShoppingBag,
  Info,
} from 'lucide-react';
import { PRODUCT_INFO } from '../data/productData';
import { ProductThumbnail } from '../components/three/ProductFallback';

export default function CartPage({ cartHook, onSelectColor }) {
  const [showDemoCheckout, setShowDemoCheckout] = useState(false);
  const {
    cartItems,
    wishlist,
    subtotal,
    totalSavings,
    updateQuantity,
    removeFromCart,
    clearCart,
    addToCart,
    toggleWishlist,
  } = cartHook;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 min-h-[75vh]">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777777] hover:text-[#171717] transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to SONIQ Air Pro 3D Experience
          </Link>
          <h1 className="font-display text-3xl font-bold text-[#171717]">
            Demo Cart & Wishlist
          </h1>
        </div>

        {cartItems.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="px-3.5 py-2 rounded-xl border border-[#E9E9E5] bg-white text-xs font-medium text-[#777777] hover:text-[#171717] transition-colors"
          >
            Clear Cart
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#171717]">
            Shopping Bag ({cartItems.reduce((s, i) => s + i.quantity, 0)})
          </h2>

          {cartItems.length === 0 ? (
            <div className="p-10 rounded-3xl bg-white border border-[#E9E9E5] text-center">
              <div className="w-12 h-12 rounded-full bg-[#F7F7F4] border border-[#E9E9E5] flex items-center justify-center mx-auto mb-3">
                <ShoppingBag className="w-5 h-5 text-[#777777]" />
              </div>
              <p className="font-display text-base font-semibold text-[#171717]">
                Your bag is currently empty
              </p>
              <p className="text-xs text-[#777777] mt-1 mb-5">
                Explore the interactive 3D earbuds and add a finish to your demo cart.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#171717] text-white text-xs font-semibold"
              >
                Configure SONIQ Air Pro
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <motion.div
                key={item.colorId}
                layout
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-[#E9E9E5] shadow-card"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-[#F7F7F4] border border-[#E9E9E5] flex items-center justify-center shrink-0">
                    <ProductThumbnail colorId={item.colorId} className="w-16 h-16" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#171717]">
                      {item.productName}
                    </h3>
                    <p className="text-xs text-[#777777] flex items-center gap-1.5 mt-1">
                      <span
                        className="w-3 h-3 rounded-full border border-black/15"
                        style={{ backgroundColor: item.swatch }}
                      />
                      {item.colorName}
                    </p>
                    <p className="text-xs text-[#777777] mt-1">
                      {PRODUCT_INFO.currency}
                      {item.price.toLocaleString('en-IN')} each (Demo Price)
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="inline-flex items-center rounded-xl bg-[#F7F7F4] border border-[#E9E9E5]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.colorId, -1)}
                      aria-label="Decrease quantity"
                      className="p-2 text-[#171717] hover:bg-white rounded-l-xl"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.colorId, 1)}
                      aria-label="Increase quantity"
                      className="p-2 text-[#171717] hover:bg-white rounded-r-xl"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <span className="font-display text-base font-bold text-[#171717] min-w-[78px] text-right">
                    {PRODUCT_INFO.currency}
                    {(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.colorId)}
                    aria-label={`Remove ${item.colorName}`}
                    className="p-2 text-[#777777] hover:text-[#171717] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))
          )}

          {/* Wishlist Section */}
          <div className="pt-8">
            <h2 className="font-display text-lg font-semibold text-[#171717] mb-4 flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Saved Wishlist ({wishlist.length})
            </h2>

            {wishlist.length === 0 ? (
              <p className="text-xs text-[#777777] p-5 rounded-2xl bg-white border border-[#E9E9E5]">
                No finishes saved to your wishlist yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {wishlist.map((w) => (
                  <div
                    key={w.colorId}
                    className="p-4 rounded-2xl bg-white border border-[#E9E9E5] flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <ProductThumbnail colorId={w.colorId} className="w-12 h-12 shrink-0" />
                      <div>
                        <p className="font-display text-sm font-bold text-[#171717]">
                          {w.colorName}
                        </p>
                        <p className="text-xs text-[#777777]">
                          {PRODUCT_INFO.currency}
                          {w.price.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectColor(w.colorId);
                          addToCart(w.colorId, 1, false);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-[#171717] text-white text-[11px] font-semibold"
                      >
                        Move to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(w.colorId)}
                        aria-label={`Remove ${w.colorName} from wishlist`}
                        className="p-1.5 rounded-xl text-[#777777] hover:text-[#171717]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-5">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E9E9E5] shadow-soft space-y-5">
            <h2 className="font-display text-lg font-bold text-[#171717]">
              Demo Order Summary
            </h2>

            <div className="space-y-3 text-sm border-b border-[#E9E9E5] pb-5">
              <div className="flex justify-between text-[#555555]">
                <span>Demo Subtotal</span>
                <span>
                  {PRODUCT_INFO.currency}
                  {subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-[#437860]">
                <span>Demo Discount Savings</span>
                <span>
                  -{PRODUCT_INFO.currency}
                  {totalSavings.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-[#555555]">
                <span>Shipping (Demo)</span>
                <span>Free</span>
              </div>
            </div>

            <div className="flex justify-between items-baseline">
              <span className="font-display text-base font-bold text-[#171717]">
                Estimated Total
              </span>
              <span className="font-display text-2xl font-bold text-[#171717]">
                {PRODUCT_INFO.currency}
                {subtotal.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              type="button"
              disabled={cartItems.length === 0}
              onClick={() => setShowDemoCheckout(true)}
              className={`w-full py-3.5 px-5 rounded-2xl text-sm font-semibold transition-colors ${
                cartItems.length === 0
                  ? 'bg-[#E9E9E5] text-[#777777] cursor-not-allowed'
                  : 'bg-[#171717] text-white hover:bg-[#2C2E33]'
              }`}
            >
              Preview Demo Checkout
            </button>

            {showDemoCheckout && (
              <div className="p-4 rounded-2xl bg-[#B8DCCB]/35 border border-[#B8DCCB] text-xs text-[#171717] flex items-start gap-2.5">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#437860]" />
                <div>
                  <p className="font-semibold">Demo Mode Notice</p>
                  <p className="mt-1 leading-relaxed text-[#333333]">
                    This storefront is an interactive 3D product demonstration. No real payment processing or order fulfillment takes place.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
