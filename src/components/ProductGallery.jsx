import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Compass, Sparkles, ArrowUpRight } from 'lucide-react';
import ChargingCase from './three/ChargingCase';
import EarbudModel from './three/EarbudModel';
import ProductFallback from './three/ProductFallback';
import { COLOR_VARIANTS, DESIGN_HOTSPOTS } from '../data/productData';

import travelImg from '../assets/lifestyle/travel.jpg';
import gymImg from '../assets/lifestyle/gym.jpg';
import workImg from '../assets/lifestyle/work.jpg';
import commuteImg from '../assets/lifestyle/commute.jpg';

const SHOWCASE_PRESETS = [
  { id: 'hero', label: '3/4 Hero', pos: [2.25, 1.3, 3.0], target: [0, 0.25, 0], open: true, out: true },
  { id: 'front', label: 'Front LED', pos: [0, 0.35, 3.3], target: [0, 0.1, 0], open: false, out: false },
  { id: 'rear', label: 'Rear Hinge', pos: [0.3, 0.75, -3.2], target: [0, 0.2, 0], open: true, out: false },
  { id: 'bottom', label: 'USB-C Base', pos: [0.4, -2.5, 2.1], target: [0, -0.5, 0], open: false, out: false },
];

function ShowcaseCameraRig({ preset, controlsRef }) {
  const { camera } = useThree();
  const goalPos = useMemo(() => new THREE.Vector3(), []);
  const goalTarget = useMemo(() => new THREE.Vector3(), []);
  const activeRef = useRef(false);

  useEffect(() => {
    if (preset) {
      goalPos.set(...preset.pos);
      goalTarget.set(...preset.target);
      activeRef.current = true;
    }
  }, [preset, goalPos, goalTarget]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    if (activeRef.current) {
      const a = 1 - Math.exp(-Math.min(delta, 0.05) * 5.5);
      camera.position.lerp(goalPos, a);
      controls.target.lerp(goalTarget, a);
      controls.update();
      if (camera.position.distanceTo(goalPos) < 0.03) {
        activeRef.current = false;
      }
    }
  });

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const cancel = () => {
      activeRef.current = false;
    };
    controls.addEventListener('start', cancel);
    return () => controls.removeEventListener('start', cancel);
  }, [controlsRef]);

  return null;
}

const LIFESTYLE_CARDS = [
  {
    id: 'travel',
    category: 'Travel',
    title: 'Quiet the cabin. Keep the horizon.',
    description:
      'Active acoustic isolation softens engine drone and terminal chatter while soft silicone tips stay comfortable across long journeys.',
    image: travelImg,
    alt: 'Traveler wearing SONIQ Air Pro wireless earbuds beside a sunlit train window',
  },
  {
    id: 'gym',
    category: 'Gym Workouts',
    title: 'Locked-in ergonomics in motion.',
    description:
      'Featherweight contoured geometry stays balanced through high-tempo sets, sprints, and recovery stretches.',
    image: gymImg,
    alt: 'Athlete wearing SONIQ Air Pro wireless earbuds during a sunlit studio gym workout',
  },
  {
    id: 'work',
    category: 'Deep Work',
    title: 'Built for focus and crisp voice calls.',
    description:
      'Dual beamforming stem microphones isolate your voice cleanly on back-to-back calls, then dock effortlessly on your desk.',
    image: workImg,
    alt: 'Modern desk workspace with SONIQ Air Pro earbuds and pebble charging case',
  },
  {
    id: 'commute',
    category: 'Daily Commuting',
    title: 'From doorstep to transit in seconds.',
    description:
      'Flip open the magnetic pebble hinge and connect instantly as you step into the rhythm of the city.',
    image: commuteImg,
    alt: 'Commuter walking through a sunlit architectural concourse wearing SONIQ Air Pro earbuds',
  },
];

export default function ProductGallery({ selectedColor, onJumpToHotspot }) {
  const [activePreset, setActivePreset] = useState(SHOWCASE_PRESETS[0]);
  const [selectedDetailId, setSelectedDetailId] = useState(DESIGN_HOTSPOTS[0].id);
  const [inView, setInView] = useState(false);
  const showcaseRef = useRef(null);
  const controlsRef = useRef(null);

  const variant = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS['cloud-white'];
  const selectedDetail =
    DESIGN_HOTSPOTS.find((d) => d.id === selectedDetailId) || DESIGN_HOTSPOTS[0];

  useEffect(() => {
    const el = showcaseRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setInView(entries[0].isIntersecting);
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* C. 360-DEGREE FULL-WIDTH PRODUCT SHOWCASE */}
      <section
        id="showcase-360"
        ref={showcaseRef}
        className="py-16 sm:py-24 border-t border-[#E9E9E5] bg-[#171717] text-white overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8DCCB]">
                <Compass className="w-3.5 h-3.5" />
                360-Degree Inspection
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-2">
                Precision from every angle.
              </h2>
              <p className="text-sm sm:text-base text-white/70 mt-2 max-w-xl">
                Orbit freely around the {variant.name} edition or snap directly to the rear barrel hinge, front LED diffuser, and recessed USB-C port.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {SHOWCASE_PRESETS.map((preset) => {
                const active = activePreset.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setActivePreset(preset)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all border ${
                      active
                        ? 'bg-[#B8DCCB] text-[#171717] border-[#B8DCCB]'
                        : 'bg-white/5 text-white/80 border-white/15 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative h-[380px] sm:h-[480px] rounded-3xl overflow-hidden border border-white/10 bg-[#101113]">
            {inView ? (
              <Canvas
                shadows
                dpr={[1, 1.5]}
                camera={{ position: [2.25, 1.3, 3.0], fov: 34 }}
                gl={{
                  antialias: true,
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.08,
                }}
              >
                <color attach="background" args={['#111215']} />
                <ambientLight intensity={0.55} />
                <directionalLight position={[4, 5, 4]} intensity={1.7} castShadow />
                <directionalLight position={[-4, 2, -4]} intensity={0.9} color="#B8DCCB" />

                <Environment resolution={128} frames={1}>
                  <Lightformer
                    form="rect"
                    intensity={2.2}
                    position={[0, 4, 2]}
                    scale={[6, 3, 1]}
                    color="#ffffff"
                  />
                  <Lightformer
                    form="rect"
                    intensity={1.3}
                    position={[-4, 1, -2]}
                    rotation={[0, Math.PI / 2, 0]}
                    scale={[4, 4, 1]}
                    color="#B8DCCB"
                  />
                </Environment>

                <ChargingCase colorId={selectedColor} isOpen={activePreset.open} />
                <EarbudModel
                  side="left"
                  colorId={selectedColor}
                  isRemoved={activePreset.out}
                  isCaseOpen={activePreset.open}
                />
                <EarbudModel
                  side="right"
                  colorId={selectedColor}
                  isRemoved={activePreset.out}
                  isCaseOpen={activePreset.open}
                />

                <ContactShadows
                  position={[0, -0.74, 0]}
                  opacity={0.7}
                  scale={5.5}
                  blur={2.4}
                  far={2.6}
                  color="#000000"
                />

                <OrbitControls
                  ref={controlsRef}
                  enablePan={false}
                  enableDamping
                  dampingFactor={0.07}
                  minDistance={1.7}
                  maxDistance={5.5}
                  autoRotate
                  autoRotateSpeed={0.95}
                />
                <ShowcaseCameraRig preset={activePreset} controlsRef={controlsRef} />
              </Canvas>
            ) : (
              <ProductFallback colorId={selectedColor} reason="webgl" />
            )}

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] text-white/65 pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm">
                Drag 360° • Scroll to zoom
              </span>
              <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm">
                Active View: {activePreset.label}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* D. DESIGN DETAILS WITH INTERACTIVE HOTSPOTS */}
      <section id="details" className="py-16 sm:py-24 border-t border-[#E9E9E5] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl mb-12"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">
              Micro-Craftsmanship
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] mt-2">
              Design Details
            </h2>
            <p className="text-sm sm:text-base text-[#555555] mt-3 leading-relaxed">
              Select any hardware detail below to read its engineering breakdown or focus directly on it inside the main 3D studio viewer.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Hotspot Diagram Panel */}
            <div className="lg:col-span-6 rounded-3xl bg-[#F7F7F4] border border-[#E9E9E5] p-6 sm:p-8 relative overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                  Hardware Blueprint
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white border border-[#E9E9E5] text-[11px] font-medium text-[#171717]">
                  6 Interactive Points
                </span>
              </div>

              {/* Clean Architectural SVG Diagram with Interactive Pins */}
              <div className="relative aspect-[4/3] w-full flex items-center justify-center rounded-2xl bg-white border border-[#E9E9E5] p-6">
                <svg
                  viewBox="0 0 400 300"
                  className="w-full h-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Case silhouette */}
                  <rect
                    x="115"
                    y="125"
                    width="170"
                    height="130"
                    rx="46"
                    fill={variant.materials.caseOuter}
                    stroke="#171717"
                    strokeOpacity="0.16"
                    strokeWidth="2"
                  />
                  {/* Open lid silhouette */}
                  <path
                    d="M122 125 C122 65, 278 65, 278 125"
                    fill={variant.materials.caseInner}
                    stroke="#171717"
                    strokeOpacity="0.16"
                    strokeWidth="2"
                  />
                  {/* Parting seam & hinge */}
                  <rect x="168" y="121" width="64" height="9" rx="4.5" fill={variant.materials.hingeMetal} />
                  {/* Front LED */}
                  <circle cx="200" cy="172" r="5" fill="#7CECC0" stroke="#171717" strokeOpacity="0.2" />
                  {/* USB-C Port */}
                  <rect x="178" y="246" width="44" height="10" rx="5" fill="#1E2024" stroke={variant.materials.usbRim} strokeWidth="2" />

                  {/* Left Earbud Close-up */}
                  <g transform="translate(55, 58)">
                    <ellipse cx="42" cy="40" rx="22" ry="26" fill={variant.materials.earbudBody} stroke="#171717" strokeOpacity="0.16" strokeWidth="1.5" />
                    <rect x="34" y="58" width="16" height="58" rx="8" fill={variant.materials.earbudBody} stroke="#171717" strokeOpacity="0.16" strokeWidth="1.5" />
                    <ellipse cx="64" cy="36" rx="14" ry="18" fill={variant.materials.siliconeTip} stroke="#171717" strokeOpacity="0.14" strokeWidth="1.5" />
                    <circle cx="66" cy="36" r="5" fill="#1F2126" />
                    <rect x="35" y="106" width="14" height="7" rx="3" fill={variant.materials.metalContacts} />
                  </g>

                  {/* Right Earbud Close-up */}
                  <g transform="translate(260, 58)">
                    <ellipse cx="42" cy="40" rx="22" ry="26" fill={variant.materials.earbudBody} stroke="#171717" strokeOpacity="0.16" strokeWidth="1.5" />
                    <rect x="34" y="58" width="16" height="58" rx="8" fill={variant.materials.earbudBody} stroke="#171717" strokeOpacity="0.16" strokeWidth="1.5" />
                    <ellipse cx="20" cy="36" rx="14" ry="18" fill={variant.materials.siliconeTip} stroke="#171717" strokeOpacity="0.14" strokeWidth="1.5" />
                    <circle cx="18" cy="36" r="5" fill="#1F2126" />
                    <rect x="35" y="106" width="14" height="7" rx="3" fill={variant.materials.metalContacts} />
                  </g>
                </svg>

                {/* Hotspot Pins Overlaid on Diagram */}
                {[
                  { id: 'silicone-tips', left: '29%', top: '31%' },
                  { id: 'speaker-grille', left: '70%', top: '31%' },
                  { id: 'charging-contacts', left: '24%', top: '56%' },
                  { id: 'case-hinge', left: '50%', top: '41%' },
                  { id: 'led-indicator', left: '50%', top: '57%' },
                  { id: 'usb-c-port', left: '50%', top: '84%' },
                ].map((pin, idx) => {
                  const active = selectedDetailId === pin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setSelectedDetailId(pin.id)}
                      style={{ left: pin.left, top: pin.top }}
                      aria-label={`Select hotspot ${idx + 1}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-all shadow-md ${
                        active
                          ? 'bg-[#171717] text-white scale-110 ring-4 ring-[#B8DCCB]'
                          : 'bg-white text-[#171717] border border-[#D5D5CE] hover:bg-[#B8DCCB]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Active Detail Explanation */}
              <div className="mt-5 p-5 rounded-2xl bg-white border border-[#E9E9E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#547365]">
                    <Sparkles className="w-3 h-3" />
                    Detail Highlight
                  </span>
                  <h3 className="font-display text-base font-bold text-[#171717] mt-0.5">
                    {selectedDetail.title}
                  </h3>
                  <p className="text-xs text-[#555555] leading-relaxed mt-1">
                    {selectedDetail.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToHotspot(selectedDetail)}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#171717] text-white text-xs font-semibold hover:bg-[#2C2E33] transition-colors"
                >
                  <span>Inspect in 3D</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 6 Detail Cards List */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DESIGN_HOTSPOTS.map((spot, idx) => {
                const active = selectedDetailId === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedDetailId(spot.id)}
                    className={`text-left p-5 rounded-2xl border transition-all ${
                      active
                        ? 'bg-[#F7F7F4] border-[#171717] shadow-sm'
                        : 'bg-white border-[#E9E9E5] hover:border-[#D5D5CE] hover:bg-[#F7F7F4]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                          active
                            ? 'bg-[#171717] text-white'
                            : 'bg-[#F7F7F4] text-[#171717] border border-[#E9E9E5]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-[11px] font-medium text-[#777777]">
                        {spot.shortLabel}
                      </span>
                    </div>
                    <h4 className="font-display text-sm font-bold text-[#171717]">
                      {spot.title}
                    </h4>
                    <p className="text-xs text-[#555555] leading-relaxed mt-1.5 line-clamp-3">
                      {spot.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* E. LIFESTYLE SECTION */}
      <section id="lifestyle" className="py-16 sm:py-24 border-t border-[#E9E9E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl mb-12"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#777777]">
              Everyday Rhythm
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717] mt-2">
              Sound That Moves With You.
            </h2>
            <p className="text-sm sm:text-base text-[#555555] mt-3 leading-relaxed">
              Designed to transition seamlessly from quiet focus at your desk to high-energy workouts and daily commutes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LIFESTYLE_CARDS.map((card, idx) => (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-3xl overflow-hidden bg-white border border-[#E9E9E5] shadow-card"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#ECECE6]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F7F7F4] border border-[#E9E9E5] text-[#547365] mb-3">
                    {card.category}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#171717]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#555555] leading-relaxed mt-2">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
