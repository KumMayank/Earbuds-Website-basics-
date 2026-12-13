import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Info } from 'lucide-react';
import { PRODUCT_INFO } from '../data/productData';
import { ProductThumbnail } from './three/ProductFallback';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  subtotal,
  totalSavings,
  onUpdateQuantity,
  onRemoveItem,
}) {
  const [demoNoticeOpen, setDemoNoticeOpen] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/35 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white border-l border-[#E9E9E5] shadow-2xl flex flex-col"
            aria-label="Shopping Cart Drawer"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E9E9E5] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#171717]" />
                <h2 className="font-display text-base font-bold text-[#171717]">
                  Your Demo Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart drawer"
                className="p-2 rounded-full text-[#777777] hover:text-[#171717] hover:bg-[#F7F7F4] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 rounded-full bg-[#F7F7F4] border border-[#E9E9E5] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6 text-[#777777]" />
                  </div>
                  <p className="font-display text-sm font-semibold text-[#171717]">
                    Your demo bag is empty
                  </p>
                  <p className="text-xs text-[#777777] mt-1 max-w-xs">
                    Choose a finish in the 3D configurator and click Add to Cart to preview your bag.
                  </p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.colorId}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F7F4] border border-[#E9E9E5]"
                  >
                    <div className="w-16 h-16 rounded-xl bg-white border border-[#E9E9E5] flex items-center justify-center shrink-0">
                      <ProductThumbnail colorId={item.colorId} className="w-14 h-14" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-sm font-semibold text-[#171717] truncate">
                            {item.productName}
                          </h3>
                          <p className="text-xs text-[#777777] flex items-center gap-1.5 mt-0.5">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-black/15"
                              style={{ backgroundColor: item.swatch }}
                            />
                            {item.colorName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.colorId)}
                          aria-label={`Remove ${item.colorName}`}
                          className="p-1 text-[#777777] hover:text-[#171717] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center rounded-xl bg-white border border-[#E9E9E5]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.colorId, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#171717] hover:bg-[#F7F7F4] rounded-l-xl"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-[#171717]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.colorId, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#171717] hover:bg-[#F7F7F4] rounded-r-xl"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-display text-sm font-bold text-[#171717]">
                          {PRODUCT_INFO.currency}
                          {(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-[#E9E9E5] bg-[#F7F7F4]/60 space-y-4">
                <div className="space-y-1.5 text-xs">
                  {totalSavings > 0 && (
                    <div className="flex items-center justify-between text-[#437860] font-medium">
                      <span>Demo Bundle Savings</span>
                      <span>
                        -{PRODUCT_INFO.currency}
                        {totalSavings.toLocaleString('en-IN')}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm font-bold text-[#171717]">
                    <span>Demo Subtotal</span>
                    <span>
                      {PRODUCT_INFO.currency}
                      {subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {demoNoticeOpen && (
                  <div className="p-3 rounded-xl bg-[#B8DCCB]/35 border border-[#B8DCCB] text-xs text-[#171717] flex items-start gap-2">
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#437860]" />
                    <span>
                      This is a frontend product showcase demo. No payment gateway is connected and no real order or charge has been placed.
                    </span>
                  </div>
                )}

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setDemoNoticeOpen(true)}
                    className="w-full py-3.5 px-5 rounded-2xl bg-[#171717] text-white text-sm font-semibold hover:bg-[#2C2E33] transition-colors"
                  >
                    Preview Demo Checkout
                  </button>
                  <Link
                    to="/cart"
                    onClick={onClose}
                    className="flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-2xl bg-white border border-[#E9E9E5] text-xs font-medium text-[#171717] hover:bg-[#F7F7F4] transition-colors"
                  >
                    <span>Open Full Cart & Wishlist Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
