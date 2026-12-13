import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquareQuote } from 'lucide-react';
import { SAMPLE_REVIEWS } from '../data/reviews';
import { COLOR_VARIANTS } from '../data/productData';

export default function Reviews() {
  return (
    <section id="reviews" className="py-16 sm:py-24 border-t border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">
              Listener Impressions
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] mt-2">
              Customer Reviews
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E9E9E5] text-xs text-[#777777]">
            <MessageSquareQuote className="w-3.5 h-3.5 text-[#547365]" />
            Fictional sample reviews (Demo content)
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SAMPLE_REVIEWS.map((rev, idx) => {
            const variant = COLOR_VARIANTS[rev.colorId] || COLOR_VARIANTS['cloud-white'];
            return (
              <motion.article
                key={rev.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="p-6 sm:p-7 rounded-3xl bg-white border border-[#E9E9E5] shadow-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${
                            n <= rev.rating
                              ? 'fill-[#171717] text-[#171717]'
                              : 'text-[#E9E9E5]'
                          }`}
                        />
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F7F7F4] border border-[#E9E9E5] text-[11px] font-medium text-[#171717]">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/15"
                        style={{ backgroundColor: variant.swatch }}
                      />
                      {rev.color}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-[#171717]">
                    {rev.title}
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed mt-2">
                    “{rev.review}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E9E9E5] flex items-center justify-between text-xs text-[#777777]">
                  <span className="font-semibold text-[#171717]">{rev.name}</span>
                  <span>{rev.date} • Demo Review</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
