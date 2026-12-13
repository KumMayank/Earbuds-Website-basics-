import React from 'react';
import { motion } from 'framer-motion';
import {
  ChevronUp,
  ChevronDown,
  ArrowUpLeft,
  ArrowUpRight,
  ArrowDownToLine,
  RotateCw,
  RotateCcw,
} from 'lucide-react';

export default function ProductControls({
  isCaseOpen,
  leftRemoved,
  rightRemoved,
  autoRotate,
  isAnimating,
  onOpenCase,
  onCloseCase,
  onToggleLeft,
  onToggleRight,
  onInsertAll,
  onToggleRotate,
  onResetView,
}) {
  const anyRemoved = leftRemoved || rightRemoved;

  const controls = [
    {
      id: 'open-case',
      label: 'Open Case',
      icon: ChevronUp,
      onClick: onOpenCase,
      disabled: isAnimating || isCaseOpen,
      active: isCaseOpen && !anyRemoved,
    },
    {
      id: 'close-case',
      label: 'Close Case',
      icon: ChevronDown,
      onClick: onCloseCase,
      disabled: isAnimating || !isCaseOpen,
      active: !isCaseOpen,
    },
    {
      id: 'remove-left',
      label: leftRemoved ? 'Dock Left Earbud' : 'Remove Left Earbud',
      shortLabel: leftRemoved ? 'Dock Left' : 'Left Earbud',
      icon: ArrowUpLeft,
      onClick: onToggleLeft,
      disabled: isAnimating,
      active: leftRemoved,
    },
    {
      id: 'remove-right',
      label: rightRemoved ? 'Dock Right Earbud' : 'Remove Right Earbud',
      shortLabel: rightRemoved ? 'Dock Right' : 'Right Earbud',
      icon: ArrowUpRight,
      onClick: onToggleRight,
      disabled: isAnimating,
      active: rightRemoved,
    },
    {
      id: 'insert-earbuds',
      label: 'Insert Earbuds',
      icon: ArrowDownToLine,
      onClick: onInsertAll,
      disabled: isAnimating || !anyRemoved,
      active: false,
    },
    {
      id: 'rotate-product',
      label: autoRotate ? 'Stop Rotation' : 'Rotate Product',
      icon: RotateCw,
      onClick: onToggleRotate,
      disabled: false,
      active: autoRotate,
    },
    {
      id: 'reset-view',
      label: 'Reset View',
      icon: RotateCcw,
      onClick: onResetView,
      disabled: false,
      active: false,
    },
  ];

  return (
    <div className="mt-4 rounded-2xl bg-white border border-[#E9E9E5] p-3 sm:p-4 shadow-card">
      <div className="flex items-center justify-between mb-2.5 px-1">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
          Interactive Controls
        </span>
        <span className="text-[11px] text-[#777777]">
          {isAnimating ? 'Motion in progress...' : 'Tap to animate 3D hardware'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {controls.map((ctrl) => {
          const Icon = ctrl.icon;
          return (
            <motion.button
              key={ctrl.id}
              type="button"
              whileTap={!ctrl.disabled ? { scale: 0.97 } : undefined}
              onClick={ctrl.onClick}
              disabled={ctrl.disabled}
              aria-pressed={ctrl.active}
              className={`flex items-center justify-center sm:justify-start gap-2 px-3 py-2.5 rounded-xl text-xs font-medium transition-all min-h-[42px] border ${
                ctrl.active
                  ? 'bg-[#171717] text-white border-[#171717] shadow-sm'
                  : ctrl.disabled
                  ? 'bg-[#F7F7F4] text-[#B3B3AC] border-[#E9E9E5] cursor-not-allowed'
                  : 'bg-[#F7F7F4] text-[#171717] border-[#E9E9E5] hover:bg-[#ECECE6] hover:border-[#D5D5CE]'
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 shrink-0 ${
                  ctrl.id === 'rotate-product' && ctrl.active ? 'animate-spin' : ''
                }`}
              />
              <span className="truncate">{ctrl.label}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
