import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Menu, X } from 'lucide-react';

export default function Header({ totalItems, wishlistCount, onOpenCart }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '/product';

  const navLinks = [
    { label: '3D Studio', href: '#viewer' },
    { label: 'Highlights', href: '#highlights' },
    { label: 'Specifications', href: '#specs' },
    { label: 'Design Details', href: '#details' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#F7F7F4]/85 border-b border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          aria-label="SONIQ Home"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#171717] text-white font-display text-xs font-bold tracking-wider group-hover:bg-[#2C2E33] transition-colors">
            S
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-base font-bold tracking-[0.22em] text-[#171717]">
              SONIQ
            </span>
            <span className="hidden sm:inline text-xs font-medium text-[#777777]">
              Air Pro
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {isHome ? (
            navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs font-medium text-[#555555] hover:text-[#171717] transition-colors"
              >
                {item.label}
              </a>
            ))
          ) : (
            <Link
              to="/"
              className="text-xs font-medium text-[#555555] hover:text-[#171717] transition-colors"
            >
              Back to SONIQ Air Pro
            </Link>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/cart"
            aria-label={`Wishlist and Cart (${wishlistCount} saved)`}
            className="relative flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-[#171717] hover:bg-white border border-transparent hover:border-[#E9E9E5] transition-all"
          >
            <Heart className="w-4 h-4" />
            <span className="hidden sm:inline">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#B8DCCB] text-[#171717] text-[10px] font-bold">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart drawer (${totalItems} items)`}
            className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#171717] text-white text-xs font-semibold hover:bg-[#2C2E33] transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Cart</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={totalItems}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#B8DCCB] text-[#171717] text-[10px] font-bold"
              >
                {totalItems}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle mobile menu"
            className="lg:hidden p-2 rounded-full text-[#171717] hover:bg-white border border-transparent hover:border-[#E9E9E5]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-white border-b border-[#E9E9E5]"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {isHome ? (
                navLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 px-3 rounded-xl text-sm font-medium text-[#171717] hover:bg-[#F7F7F4]"
                  >
                    {item.label}
                  </a>
                ))
              ) : (
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-3 rounded-xl text-sm font-medium text-[#171717] hover:bg-[#F7F7F4]"
                >
                  Back to SONIQ Air Pro
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
