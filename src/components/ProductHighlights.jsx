import React from 'react';
import { motion } from 'framer-motion';
import {
  VolumeX,
  AudioWaveform,
  BatteryCharging,
  Feather,
  Bluetooth,
  Fingerprint,
} from 'lucide-react';
import { PRODUCT_HIGHLIGHTS } from '../data/productData';

const ICON_MAP = {
  anc: VolumeX,
  audio: AudioWaveform,
  battery: BatteryCharging,
  ergonomics: Feather,
  bluetooth: Bluetooth,
  touch: Fingerprint,
};

function HighlightIllustration({ id }) {
  if (id === 'anc') {
    return (
      <div className="flex items-center gap-1 h-7">
        {[0.35, 0.75, 1, 0.6, 0.25, 0.25, 0.25].map((h, i) => (
          <motion.span
            key={i}
            animate={{ scaleY: [h, h * 0.45, h] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.12 }}
            className={`w-1 rounded-full origin-center ${
              i < 4 ? 'bg-[#171717]' : 'bg-[#B8DCCB]'
            }`}
            style={{ height: `${Math.round(h * 24)}px` }}
          />
        ))}
      </div>
    );
  }
  if (id === 'audio') {
    return (
      <div className="flex items-end gap-1 h-7">
        {[10, 18, 26, 20, 14, 24, 12].map((px, i) => (
          <motion.span
            key={i}
            animate={{ height: [px * 0.55, px, px * 0.65] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.1 }}
            className="w-1 rounded-full bg-[#171717]"
            style={{ height: `${px}px` }}
          />
        ))}
      </div>
    );
  }
  if (id === 'battery') {
    return (
      <div className="flex items-center gap-1.5">
        <div className="w-12 h-5 rounded-md border border-[#171717]/25 p-0.5 flex items-center">
          <motion.div
            animate={{ width: ['45%', '92%', '45%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full rounded-[3px] bg-[#B8DCCB]"
          />
        </div>
        <div className="w-1 h-2.5 rounded-r bg-[#171717]/30" />
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5">
      <motion.span
        animate={{ scale: [1, 1.35, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="w-2.5 h-2.5 rounded-full bg-[#B8DCCB]"
      />
      <span className="w-8 h-[2px] rounded-full bg-[#E9E9E5]" />
    </div>
  );
}

export default function ProductHighlights() {
  return (
    <section id="highlights" className="py-16 sm:py-24 border-t border-[#E9E9E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">
            Acoustic Architecture
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] mt-2">
            Engineered for effortless listening.
          </h2>
          <p className="text-sm sm:text-base text-[#555555] mt-3 leading-relaxed">
            Every curve, acoustic vent, and silicone seal on SONIQ Air Pro balances comfort with focused everyday performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PRODUCT_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICON_MAP[item.id] || AudioWaveform;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group p-6 sm:p-7 rounded-3xl bg-white border border-[#E9E9E5] shadow-card hover:shadow-soft transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#F7F7F4] border border-[#E9E9E5] flex items-center justify-center group-hover:bg-[#B8DCCB]/40 transition-colors">
                      <Icon className="w-5 h-5 text-[#171717]" />
                    </div>
                    <HighlightIllustration id={item.id} />
                  </div>

                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#547365]">
                    {item.metric}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#171717] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[#777777] mt-0.5">
                    {item.subtitle}
                  </p>
                  <p className="text-sm text-[#555555] leading-relaxed mt-3">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
