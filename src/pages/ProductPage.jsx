import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import ProductViewer from '../components/three/ProductViewer';
import ProductControls from '../components/ProductControls';
import ProductInfo from '../components/ProductInfo';
import ProductHighlights from '../components/ProductHighlights';
import ProductSpecifications from '../components/ProductSpecifications';
import ProductGallery from '../components/ProductGallery';
import Reviews from '../components/Reviews';
import FAQ from '../components/FAQ';
import { COLOR_VARIANTS, PRODUCT_INFO } from '../data/productData';

export default function ProductPage({
  selectedColor,
  onSelectColor,
  cartHook,
}) {
  const [studioId, setStudioId] = useState('studio-white');
  const [isCaseOpen, setIsCaseOpen] = useState(false);
  const [leftRemoved, setLeftRemoved] = useState(false);
  const [rightRemoved, setRightRemoved] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [showHotspots, setShowHotspots] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [cameraCommand, setCameraCommand] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const lockAnimation = useCallback((durationMs) => {
    setIsAnimating(true);
    const id = setTimeout(() => {
      setIsAnimating(false);
    }, durationMs);
    timersRef.current.push(id);
  }, []);

  const handleOpenCase = useCallback(() => {
    if (isAnimating || isCaseOpen) return;
    setIsCaseOpen(true);
    lockAnimation(650);
  }, [isAnimating, isCaseOpen, lockAnimation]);

  const handleCloseCase = useCallback(() => {
    if (isAnimating || !isCaseOpen) return;
    if (leftRemoved || rightRemoved) {
      // Dock earbuds first so they never clip through the closing lid
      setLeftRemoved(false);
      setRightRemoved(false);
      setIsAnimating(true);
      const t1 = setTimeout(() => {
        setIsCaseOpen(false);
      }, 520);
      const t2 = setTimeout(() => {
        setIsAnimating(false);
      }, 1150);
      timersRef.current.push(t1, t2);
    } else {
      setIsCaseOpen(false);
      lockAnimation(650);
    }
  }, [isAnimating, isCaseOpen, leftRemoved, rightRemoved, lockAnimation]);

  const handleToggleEarbud = useCallback(
    (side) => {
      if (isAnimating) return;
      const isCurrentlyRemoved = side === 'left' ? leftRemoved : rightRemoved;
      const setRemoved = side === 'left' ? setLeftRemoved : setRightRemoved;

      if (!isCurrentlyRemoved && !isCaseOpen) {
        // Auto-open case first before lifting earbud
        setIsCaseOpen(true);
        setIsAnimating(true);
        const t1 = setTimeout(() => {
          setRemoved(true);
        }, 420);
        const t2 = setTimeout(() => {
          setIsAnimating(false);
        }, 1050);
        timersRef.current.push(t1, t2);
      } else {
        setRemoved(!isCurrentlyRemoved);
        lockAnimation(680);
      }
    },
    [isAnimating, leftRemoved, rightRemoved, isCaseOpen, lockAnimation]
  );

  const handleInsertAll = useCallback(() => {
    if (isAnimating || (!leftRemoved && !rightRemoved)) return;
    setLeftRemoved(false);
    setRightRemoved(false);
    lockAnimation(680);
  }, [isAnimating, leftRemoved, rightRemoved, lockAnimation]);

  const handleResetView = useCallback(() => {
    setAutoRotate(false);
    setActiveHotspot(null);
    setCameraCommand({ type: 'reset', ts: Date.now() });
  }, []);

  const handleSelectHotspot = useCallback(
    (spot) => {
      if (!spot) {
        setActiveHotspot(null);
        return;
      }
      setAutoRotate(false);
      setActiveHotspot(spot);
      setShowHotspots(true);

      // Prepare case/earbud state cleanly so the inspected feature is visible
      if (spot.requiresOpen && !isCaseOpen) {
        setIsCaseOpen(true);
      }
      if (spot.requiresRemoved === 'left' && !leftRemoved) {
        if (!isCaseOpen) {
          setTimeout(() => setLeftRemoved(true), 350);
        } else {
          setLeftRemoved(true);
        }
      } else if (spot.requiresRemoved === 'right' && !rightRemoved) {
        if (!isCaseOpen) {
          setTimeout(() => setRightRemoved(true), 350);
        } else {
          setRightRemoved(true);
        }
      }

      setCameraCommand({ type: 'hotspot', hotspot: spot, ts: Date.now() });
    },
    [isCaseOpen, leftRemoved, rightRemoved]
  );

  const handleJumpToHotspot = useCallback(
    (spot) => {
      const viewerEl = document.getElementById('viewer');
      if (viewerEl) {
        viewerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setTimeout(() => {
        handleSelectHotspot(spot);
      }, 300);
    },
    [handleSelectHotspot]
  );

  const handleBuyNow = useCallback(
    (colorId) => {
      cartHook.addToCart(colorId, 1, true);
    },
    [cartHook]
  );

  const currentVariant = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS['cloud-white'];

  return (
    <main className="pb-24 md:pb-0">
      {/* HERO 2-COLUMN INTERACTIVE PRODUCT SECTION */}
      <section id="viewer" className="pt-6 sm:pt-10 pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Minimalist Eyebrow Intro */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap items-center justify-between gap-2 mb-5"
          >
            <p className="text-xs font-medium tracking-wide text-[#777777]">
              SONIQ Audio Studio • Interactive 3D Product Configurator
            </p>
            <p className="text-xs font-medium text-[#171717]">
              “{PRODUCT_INFO.tagline}”
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
            {/* LEFT COLUMN: 3D Viewer + Interactive Controls */}
            <div className="lg:col-span-7">
              <ProductViewer
                colorId={selectedColor}
                studioId={studioId}
                onChangeStudio={setStudioId}
                isCaseOpen={isCaseOpen}
                leftRemoved={leftRemoved}
                rightRemoved={rightRemoved}
                autoRotate={autoRotate}
                showHotspots={showHotspots}
                onToggleHotspots={() => setShowHotspots((v) => !v)}
                activeHotspot={activeHotspot}
                onSelectHotspot={handleSelectHotspot}
                onToggleEarbud={handleToggleEarbud}
                cameraCommand={cameraCommand}
                onClearCameraCommand={() => setCameraCommand(null)}
                isAnimating={isAnimating}
              />

              <ProductControls
                isCaseOpen={isCaseOpen}
                leftRemoved={leftRemoved}
                rightRemoved={rightRemoved}
                autoRotate={autoRotate}
                isAnimating={isAnimating}
                onOpenCase={handleOpenCase}
                onCloseCase={handleCloseCase}
                onToggleLeft={() => handleToggleEarbud('left')}
                onToggleRight={() => handleToggleEarbud('right')}
                onInsertAll={handleInsertAll}
                onToggleRotate={() => setAutoRotate((r) => !r)}
                onResetView={handleResetView}
              />
            </div>

            {/* RIGHT COLUMN: Product Information & Purchase Actions */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <ProductInfo
                selectedColor={selectedColor}
                onSelectColor={onSelectColor}
                onAddToCart={(c) => cartHook.addToCart(c, 1, false)}
                onBuyNow={handleBuyNow}
                onToggleWishlist={cartHook.toggleWishlist}
                isWishlisted={cartHook.isWishlisted(selectedColor)}
                lastAddedToast={cartHook.lastAddedToast}
              />
            </div>
          </div>
        </div>
      </section>

      {/* A. PRODUCT HIGHLIGHTS */}
      <ProductHighlights />

      {/* B. PRODUCT SPECIFICATIONS */}
      <ProductSpecifications />

      {/* C. 360 SHOWCASE, D. DESIGN DETAILS, E. LIFESTYLE */}
      <ProductGallery
        selectedColor={selectedColor}
        onJumpToHotspot={handleJumpToHotspot}
      />

      {/* F. CUSTOMER REVIEWS */}
      <Reviews />

      {/* G. FAQ */}
      <FAQ />

      {/* MOBILE STICKY ADD TO CART BAR */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E9E9E5] px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
        <div className="min-w-0">
          <p className="font-display text-xs font-bold text-[#171717] truncate">
            {PRODUCT_INFO.name} • {currentVariant.name}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-sm font-bold text-[#171717]">
              {PRODUCT_INFO.currency}
              {PRODUCT_INFO.price.toLocaleString('en-IN')}
            </span>
            <span className="text-[11px] text-[#777777] line-through">
              {PRODUCT_INFO.currency}
              {PRODUCT_INFO.originalPrice.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => cartHook.addToCart(selectedColor, 1, true)}
          className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171717] text-white text-xs font-semibold"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add to Cart
        </button>
      </div>
    </main>
  );
}
