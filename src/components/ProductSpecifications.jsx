import React from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { PRODUCT_SPECIFICATIONS } from '../data/productData';

export default function ProductSpecifications() {
  return (
    <section id="specs" className="py-16 sm:py-24 border-t border-[#E9E9E5] bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">
              Technical Profile
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] mt-2">
              Product Specifications
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F7F7F4] border border-[#E9E9E5] text-xs text-[#777777]">
            <Info className="w-3.5 h-3.5 text-[#547365] shrink-0" />
            <span>Demo specs marked as sample content</span>
          </div>
        </motion.div>

        <div className="rounded-3xl border border-[#E9E9E5] overflow-hidden bg-[#F7F7F4]/50">
          <div className="divide-y divide-[#E9E9E5]">
            {PRODUCT_SPECIFICATIONS.map((spec, idx) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-6 py-4 sm:py-5 items-center hover:bg-white transition-colors"
              >
                <div className="sm:col-span-5 text-xs sm:text-sm font-semibold text-[#171717]">
                  {spec.label}
                </div>
                <div className="sm:col-span-7 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#555555]">
                  <span>{spec.value}</span>
                  {spec.isDemo && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#B8DCCB]/45 text-[#171717]">
                      Configurable Sample
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
