import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { COLOR_VARIANTS } from '../data/productData';

export default function ColorSelector({ selectedColor, onSelectColor }) {
  const variants = Object.values(COLOR_VARIANTS);
  const current = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS['cloud-white'];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
          Finish
        </span>
        <motion.span
          key={current.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="text-sm font-medium text-[#171717]"
        >
          {current.name}
        </motion.span>
      </div>

      <div className="flex items-center gap-3" role="radiogroup" aria-label="Select earbud color">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedColor;
          const isDarkSwatch = variant.id === 'midnight-gray';
          return (
            <button
              key={variant.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={variant.name}
              onClick={() => onSelectColor(variant.id)}
              className={`group relative flex items-center gap-2.5 px-3 py-2 rounded-2xl border transition-all duration-200 ${
                isSelected
                  ? 'bg-white border-[#171717] shadow-sm ring-1 ring-[#171717]'
                  : 'bg-[#F7F7F4] border-[#E9E9E5] hover:border-[#BDBDB5]'
              }`}
            >
              <span
                className="relative flex items-center justify-center w-6 h-6 rounded-full border transition-transform group-hover:scale-105"
                style={{
                  backgroundColor: variant.swatch,
                  borderColor: variant.swatchBorder,
                }}
              >
                {isSelected && (
                  <Check
                    className={`w-3.5 h-3.5 ${
                      isDarkSwatch ? 'text-white' : 'text-[#171717]'
                    }`}
                  />
                )}
              </span>
              <span className="text-xs font-medium text-[#171717] hidden sm:inline">
                {variant.name}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-[#777777] leading-relaxed">{current.description}</p>
    </div>
  );
}
