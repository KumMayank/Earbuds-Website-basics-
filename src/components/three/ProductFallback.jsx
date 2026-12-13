import React from 'react';
import { COLOR_VARIANTS } from '../../data/productData';

/**
 * High-craft SVG vector product thumbnail & WebGL-unavailable fallback illustration
 * that dynamically updates to reflect the selected color variant.
 */
export function ProductThumbnail({ colorId = 'cloud-white', className = 'w-16 h-16' }) {
  const variant = COLOR_VARIANTS[colorId] || COLOR_VARIANTS['cloud-white'];
  const { caseOuter, caseInner, earbudBody, siliconeTip, metalContacts } = variant.materials;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`SONIQ Air Pro in ${variant.name}`}
    >
      <defs>
        <linearGradient id={`caseGrad-${colorId}`} x1="20" y1="22" x2="96" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={caseOuter} />
          <stop offset="100%" stopColor={caseInner} />
        </linearGradient>
      </defs>
      {/* Subtle ground shadow */}
      <ellipse cx="60" cy="105" rx="34" ry="5" fill="#171717" fillOpacity="0.1" />
      {/* Pebble Case Body */}
      <rect
        x="24"
        y="34"
        width="72"
        height="64"
        rx="26"
        fill={`url(#caseGrad-${colorId})`}
        stroke="#171717"
        strokeOpacity="0.12"
        strokeWidth="1.5"
      />
      {/* Parting seam */}
      <path
        d="M25 56 C45 58, 75 58, 95 56"
        stroke="#171717"
        strokeOpacity="0.18"
        strokeWidth="1.4"
      />
      {/* Front LED */}
      <circle cx="60" cy="67" r="2.5" fill="#7CECC0" />
      {/* Floating Left Earbud */}
      <g transform="translate(26, 16) rotate(-10)">
        <ellipse cx="14" cy="15" rx="9" ry="11" fill={earbudBody} stroke="#171717" strokeOpacity="0.14" />
        <rect x="11" y="21" width="6" height="19" rx="3" fill={earbudBody} stroke="#171717" strokeOpacity="0.14" />
        <rect x="11.5" y="36" width="5" height="3" rx="1.5" fill={metalContacts} />
        <ellipse cx="22" cy="14" rx="5.5" ry="7" fill={siliconeTip} stroke="#171717" strokeOpacity="0.12" />
      </g>
      {/* Floating Right Earbud */}
      <g transform="translate(66, 12) rotate(10)">
        <ellipse cx="14" cy="15" rx="9" ry="11" fill={earbudBody} stroke="#171717" strokeOpacity="0.14" />
        <rect x="11" y="21" width="6" height="19" rx="3" fill={earbudBody} stroke="#171717" strokeOpacity="0.14" />
        <rect x="11.5" y="36" width="5" height="3" rx="1.5" fill={metalContacts} />
        <ellipse cx="6" cy="14" rx="5.5" ry="7" fill={siliconeTip} stroke="#171717" strokeOpacity="0.12" />
      </g>
    </svg>
  );
}

export default function ProductFallback({ colorId = 'cloud-white', reason = 'webgl' }) {
  const variant = COLOR_VARIANTS[colorId] || COLOR_VARIANTS['cloud-white'];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#F7F7F4] to-[#ECECE6] rounded-3xl border border-[#E9E9E5]">
      <div className="relative flex items-center justify-center mb-6">
        <div
          className="absolute w-52 h-52 rounded-full blur-3xl opacity-45 transition-colors duration-500"
          style={{ backgroundColor: variant.swatch }}
        />
        <ProductThumbnail colorId={colorId} className="relative w-56 h-56 drop-shadow-xl" />
      </div>
      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-white/80 text-[#171717] border border-[#E9E9E5] mb-3">
        {variant.name} Edition
      </span>
      <h3 className="font-display text-lg font-semibold text-[#171717]">
        Interactive 3D Preview Fallback
      </h3>
      <p className="text-sm text-[#777777] max-w-sm mt-1.5">
        {reason === 'webgl'
          ? 'WebGL hardware acceleration is unavailable in this browser environment. Displaying studio vector preview for the selected finish.'
          : 'Unable to initialize 3D scene. Displaying studio preview for the selected finish.'}
      </p>
    </div>
  );
}
