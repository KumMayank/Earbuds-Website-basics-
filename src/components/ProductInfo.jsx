import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  ShoppingBag,
  Heart,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Info,
} from 'lucide-react';
import { COLOR_VARIANTS, PRODUCT_INFO } from '../data/productData';
import ColorSelector from './ColorSelector';
import { ProductThumbnail } from './three/ProductFallback';

export default function ProductInfo({
  selectedColor,
  onSelectColor,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isWishlisted,
  lastAddedToast,
}) {
  const variant = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS['cloud-white'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="flex flex-col justify-between bg-white rounded-3xl border border-[#E9E9E5] p-6 sm:p-8 shadow-soft"
    >
      <div>
        {/* Brand & Badge Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#171717]">
            <span className="w-2 h-2 rounded-full bg-[#B8DCCB]" />
            {PRODUCT_INFO.brand}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F7F7F4] text-[#777777] border border-[#E9E9E5]">
            <Info className="w-3 h-3" />
            Interactive Demo Storefront
          </span>
        </div>

        {/* Title & Headline */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717]">
              {PRODUCT_INFO.name}
            </h1>
            <p className="font-display text-lg sm:text-xl font-medium text-[#4A4A46] mt-1">
              {PRODUCT_INFO.headline}
            </p>
          </div>

          {/* Dynamic Color Thumbnail */}
          <div className="hidden sm:flex flex-col items-center p-2 rounded-2xl bg-[#F7F7F4] border border-[#E9E9E5] shrink-0">
            <ProductThumbnail colorId={selectedColor} className="w-14 h-14" />
          </div>
        </div>

        {/* Rating Row (Sample Content) */}
        <div className="flex flex-wrap items-center gap-2.5 mt-4">
          <div className="flex items-center gap-0.5 text-[#171717]" aria-label="4.8 out of 5 stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className={`w-4 h-4 ${
                  n <= 5 ? 'fill-[#171717] text-[#171717]' : 'text-[#D5D5CE]'
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-semibold text-[#171717]">
            {PRODUCT_INFO.rating}/5
          </span>
          <a
            href="#reviews"
            className="text-xs text-[#777777] hover:text-[#171717] underline underline-offset-4 transition-colors"
          >
            ({PRODUCT_INFO.reviewCount} sample reviews)
          </a>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-[#555555] leading-relaxed mt-4">
          {PRODUCT_INFO.description}
        </p>

        {/* Price Block */}
        <div className="mt-6 pt-6 border-t border-[#E9E9E5]">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-[#171717]">
              {PRODUCT_INFO.currency}
              {PRODUCT_INFO.price.toLocaleString('en-IN')}
            </span>
            <span className="text-base text-[#777777] line-through">
              {PRODUCT_INFO.currency}
              {PRODUCT_INFO.originalPrice.toLocaleString('en-IN')}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#B8DCCB] text-[#171717]">
              {PRODUCT_INFO.discountLabel}
            </span>
          </div>
          <p className="text-[11px] text-[#777777] mt-1.5">
            {PRODUCT_INFO.demoNote}
          </p>
        </div>

        {/* Color Selector */}
        <div className="mt-6 pt-6 border-t border-[#E9E9E5]">
          <ColorSelector
            selectedColor={selectedColor}
            onSelectColor={onSelectColor}
          />
        </div>
      </div>

      {/* Purchase Actions */}
      <div className="mt-8 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onAddToCart(selectedColor)}
            className="flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-2xl bg-[#171717] text-white text-sm font-semibold hover:bg-[#2C2E33] transition-colors shadow-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onBuyNow(selectedColor)}
            className="flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-2xl bg-[#B8DCCB] text-[#171717] text-sm font-semibold hover:bg-[#A6D1BC] transition-colors"
          >
            <Zap className="w-4 h-4" />
            Buy Now
          </motion.button>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.99 }}
          onClick={() => onToggleWishlist(selectedColor)}
          className={`flex items-center justify-center gap-2 w-full py-3 px-4 rounded-2xl border text-sm font-medium transition-all ${
            isWishlisted
              ? 'bg-[#F7F7F4] border-[#171717] text-[#171717]'
              : 'bg-white border-[#E9E9E5] text-[#171717] hover:bg-[#F7F7F4]'
          }`}
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? 'fill-[#171717] text-[#171717]' : 'text-[#777777]'
            }`}
          />
          {isWishlisted ? `Saved ${variant.name} to Wishlist` : 'Add to Wishlist'}
        </motion.button>

        {/* Animated Cart Confirmation */}
        <AnimatePresence>
          {lastAddedToast && (
            <motion.div
              key={lastAddedToast.id}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#F7F7F4] border border-[#B8DCCB] text-xs text-[#171717]"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#437860] shrink-0" />
                <span>
                  Added <strong>SONIQ Air Pro ({lastAddedToast.colorName})</strong> to demo cart.
                </span>
              </div>
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                style={{ backgroundColor: lastAddedToast.swatch }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Demo Assurance Row */}
        <div className="flex items-center gap-2 pt-2 text-[11px] text-[#777777]">
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#547365]" />
          <span>
            Cart and wishlist persist locally in your browser. No real payment is processed in this demo.
          </span>
        </div>
      </div>
    </motion.div>
  );
}
