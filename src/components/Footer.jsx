import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_INFO } from '../data/productData';

export default function Footer() {
  return (
    <footer className="border-t border-[#E9E9E5] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#171717] text-white font-display text-xs font-bold">
                S
              </span>
              <span className="font-display text-base font-bold tracking-[0.22em] text-[#171717]">
                {PRODUCT_INFO.brand}
              </span>
            </div>
            <p className="font-display text-sm font-medium text-[#171717]">
              {PRODUCT_INFO.tagline}
            </p>
            <p className="text-xs text-[#777777] max-w-md leading-relaxed">
              Interactive 3D consumer electronics showcase for SONIQ Air Pro. Built with WebGL, React Three Fiber, and Framer Motion. Prices, ratings, specifications, and reviews displayed on this page are configurable demo content.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-[#777777]">
              <li>
                <a href="#viewer" className="hover:text-[#171717] transition-colors">
                  Interactive 3D Viewer
                </a>
              </li>
              <li>
                <a href="#highlights" className="hover:text-[#171717] transition-colors">
                  Product Highlights
                </a>
              </li>
              <li>
                <a href="#specs" className="hover:text-[#171717] transition-colors">
                  Specifications
                </a>
              </li>
              <li>
                <a href="#details" className="hover:text-[#171717] transition-colors">
                  Design Details
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#171717] mb-3">
              Storefront Demo
            </h4>
            <ul className="space-y-2 text-xs text-[#777777]">
              <li>
                <Link to="/product" className="hover:text-[#171717] transition-colors">
                  Product Page
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#171717] transition-colors">
                  Demo Cart & Wishlist
                </Link>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#171717] transition-colors">
                  Help & FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E9E9E5] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#777777]">
          <span>© {new Date().getFullYear()} SONIQ Audio Demo Experience. All product specs & reviews are sample content.</span>
          <span>Cloud White • Mint Green • Midnight Gray</span>
        </div>
      </div>
    </footer>
  );
}
