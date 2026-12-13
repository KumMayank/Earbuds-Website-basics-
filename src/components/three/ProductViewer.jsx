import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  OrbitControls,
  ContactShadows,
  Environment,
  Lightformer,
  Html,
} from '@react-three/drei';
import { Eye, Sparkles, X, RotateCw } from 'lucide-react';
import ChargingCase from './ChargingCase';
import EarbudModel from './EarbudModel';
import ProductFallback from './ProductFallback';
import {
  COLOR_VARIANTS,
  DESIGN_HOTSPOTS,
  STUDIO_ENVIRONMENTS,
} from '../../data/productData';

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    // Handled cleanly by fallback UI
  }
  render() {
    if (this.state.hasError) {
      return <ProductFallback colorId={this.props.colorId} reason="error" />;
    }
    return this.props.children;
  }
}

const DEFAULT_CAMERA_POS = [2.1, 1.25, 3.25];
const DEFAULT_CAMERA_TARGET = [0, 0.22, 0];

/**
 * Manages smooth camera transitions (Reset View, Hotspot Focus) without
 * fighting user OrbitControls input.
 */
function CameraRig({ cameraGoal, onGoalReached, controlsRef, autoRotate }) {
  const { camera } = useThree();
  const goalPos = useMemo(() => new THREE.Vector3(), []);
  const goalTarget = useMemo(() => new THREE.Vector3(), []);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    if (cameraGoal) {
      goalPos.set(...cameraGoal.pos);
      goalTarget.set(...cameraGoal.target);
      isTransitioningRef.current = true;
    }
  }, [cameraGoal, goalPos, goalTarget]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const controls = controlsRef.current;
    if (!controls) return;

    if (isTransitioningRef.current) {
      const alpha = 1 - Math.exp(-dt * 5.5);
      camera.position.lerp(goalPos, alpha);
      controls.target.lerp(goalTarget, alpha);
      controls.update();

      if (
        camera.position.distanceTo(goalPos) < 0.025 &&
        controls.target.distanceTo(goalTarget) < 0.025
      ) {
        camera.position.copy(goalPos);
        controls.target.copy(goalTarget);
        controls.update();
        isTransitioningRef.current = false;
        if (onGoalReached) onGoalReached();
      }
    } else if (autoRotate) {
      controls.update();
    }
  });

  // Cancel scripted camera glide immediately if user interacts directly
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const handleStart = () => {
      isTransitioningRef.current = false;
    };
    controls.addEventListener('start', handleStart);
    return () => controls.removeEventListener('start', handleStart);
  }, [controlsRef]);

  return null;
}

/**
 * Floating product assembly wrapper with smooth entrance animation & subtle ambient hover.
 */
function ProductStage({
  colorId,
  isCaseOpen,
  leftRemoved,
  rightRemoved,
  onToggleEarbud,
  onLidProgress,
  onEarbudProgress,
  showHotspots,
  activeHotspotId,
  onSelectHotspot,
  isDarkStudio,
}) {
  const entranceRef = useRef();
  const entranceProgress = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (entranceProgress.current < 1) {
      entranceProgress.current = Math.min(1, entranceProgress.current + dt * 1.45);
    }
    const ease = 1 - Math.pow(1 - entranceProgress.current, 3);
    const floatY = Math.sin(state.clock.elapsedTime * 1.35) * 0.014 * ease;

    if (entranceRef.current) {
      entranceRef.current.position.y = THREE.MathUtils.lerp(-0.28, 0, ease) + floatY;
      const scale = THREE.MathUtils.lerp(0.9, 1.0, ease);
      entranceRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={entranceRef}>
      <ChargingCase
        colorId={colorId}
        isOpen={isCaseOpen}
        onLidProgress={onLidProgress}
      />
      <EarbudModel
        side="left"
        colorId={colorId}
        isRemoved={leftRemoved}
        isCaseOpen={isCaseOpen}
        onToggle={onToggleEarbud}
        onAnimationProgress={onEarbudProgress}
      />
      <EarbudModel
        side="right"
        colorId={colorId}
        isRemoved={rightRemoved}
        isCaseOpen={isCaseOpen}
        onToggle={onToggleEarbud}
        onAnimationProgress={onEarbudProgress}
      />

      {/* Interactive 3D Hotspot Markers */}
      {showHotspots &&
        DESIGN_HOTSPOTS.map((spot, idx) => {
          const isActive = activeHotspotId === spot.id;
          return (
            <Html
              key={spot.id}
              position={spot.position}
              center
              distanceFactor={6}
              zIndexRange={[20, 0]}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectHotspot(spot);
                }}
                aria-label={`Inspect ${spot.title}`}
                className={`group relative flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all duration-200 shadow-lg backdrop-blur-md whitespace-nowrap ${
                  isActive
                    ? 'bg-[#171717] text-white scale-105 ring-2 ring-[#B8DCCB]'
                    : isDarkStudio
                    ? 'bg-white/90 text-[#171717] hover:bg-[#B8DCCB]'
                    : 'bg-white/95 text-[#171717] border border-[#E9E9E5] hover:bg-[#171717] hover:text-white'
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                    isActive
                      ? 'bg-[#B8DCCB] text-[#171717]'
                      : 'bg-[#171717] text-white group-hover:bg-[#B8DCCB] group-hover:text-[#171717]'
                  }`}
                >
                  {idx + 1}
                </span>
                <span>{spot.shortLabel}</span>
              </button>
            </Html>
          );
        })}
    </group>
  );
}

/**
 * Procedural Studio Environment Lighting (zero external HDR URLs).
 */
function StudioLighting({ isDark }) {
  return (
    <>
      <ambientLight intensity={isDark ? 0.55 : 0.65} />
      <directionalLight
        position={[3.5, 5.2, 4.0]}
        intensity={isDark ? 1.7 : 1.35}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={15}
        shadow-camera-left={-2.5}
        shadow-camera-right={2.5}
        shadow-camera-top={2.5}
        shadow-camera-bottom={-2.5}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-4.0, 2.2, -3.5]}
        intensity={isDark ? 0.95 : 0.55}
        color="#d9f0e5"
      />
      <spotLight
        position={[0, -3.5, 2.5]}
        intensity={isDark ? 0.8 : 0.45}
        angle={0.7}
        penumbra={1}
        color="#ffffff"
      />

      {/* Procedural GPU Studio HDRI Lightformers */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          {/* Top Main Softbox */}
          <Lightformer
            form="rect"
            intensity={isDark ? 2.4 : 2.1}
            position={[0, 4, 2]}
            scale={[6, 3, 1]}
            color="#ffffff"
          />
          {/* Cool Left Fill */}
          <Lightformer
            form="rect"
            intensity={1.3}
            position={[-5, 1, 1]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[4, 4, 1]}
            color="#e7f5ee"
          />
          {/* Warm Right Rim */}
          <Lightformer
            form="rect"
            intensity={1.4}
            position={[5, 1.5, -1]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[4, 4, 1]}
            color="#fff7ea"
          />
          {/* Bottom Studio Floor Bounce */}
          <Lightformer
            form="ring"
            intensity={isDark ? 0.7 : 1.1}
            position={[0, -4, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[6, 6, 1]}
            color="#f3f3ee"
          />
        </group>
      </Environment>
    </>
  );
}

export default function ProductViewer({
  colorId,
  studioId,
  onChangeStudio,
  isCaseOpen,
  leftRemoved,
  rightRemoved,
  autoRotate,
  showHotspots,
  onToggleHotspots,
  activeHotspot,
  onSelectHotspot,
  onToggleEarbud,
  onLidProgress,
  onEarbudProgress,
  cameraCommand,
  onClearCameraCommand,
  isAnimating,
}) {
  const [webglSupported] = useState(() => detectWebGL());
  const [isReady, setIsReady] = useState(false);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  const controlsRef = useRef();

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const studio = STUDIO_ENVIRONMENTS[studioId] || STUDIO_ENVIRONMENTS['studio-white'];
  const variant = COLOR_VARIANTS[colorId] || COLOR_VARIANTS['cloud-white'];

  const cameraGoal = useMemo(() => {
    if (cameraCommand?.type === 'reset') {
      return {
        key: cameraCommand.ts,
        pos: DEFAULT_CAMERA_POS,
        target: DEFAULT_CAMERA_TARGET,
      };
    }
    if (cameraCommand?.type === 'hotspot' && cameraCommand.hotspot) {
      return {
        key: cameraCommand.ts,
        pos: cameraCommand.hotspot.cameraPos,
        target: cameraCommand.hotspot.cameraTarget,
      };
    }
    return null;
  }, [cameraCommand]);

  const handleGoalReached = useCallback(() => {
    if (onClearCameraCommand) onClearCameraCommand();
  }, [onClearCameraCommand]);

  return (
    <div
      className="relative w-full h-[420px] sm:h-[500px] lg:h-[620px] rounded-3xl overflow-hidden border transition-colors duration-500 shadow-soft select-none"
      style={{
        backgroundColor: studio.bg,
        borderColor: studio.isDark ? '#2B2D33' : '#E9E9E5',
      }}
    >
      {/* Top Viewer HUD */}
      <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <span
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition-colors ${
              studio.isDark
                ? 'bg-white/10 text-white border-white/15'
                : 'bg-white/85 text-[#171717] border-[#E9E9E5]'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full border border-black/15"
              style={{ backgroundColor: variant.swatch }}
            />
            {variant.name}
          </span>

          {isAnimating && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#B8DCCB] text-[#171717] shadow-sm">
              <RotateCw className="w-3 h-3 animate-spin" />
              Transitioning
            </span>
          )}
        </div>

        {/* Studio Environment Switch + Hotspots Toggle */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <div
            className={`flex items-center gap-1 p-1 rounded-full backdrop-blur-md border ${
              studio.isDark
                ? 'bg-black/40 border-white/15'
                : 'bg-white/85 border-[#E9E9E5]'
            }`}
            role="group"
            aria-label="Studio background environment"
          >
            {Object.values(STUDIO_ENVIRONMENTS).map((env) => {
              const selected = env.id === studio.id;
              return (
                <button
                  key={env.id}
                  type="button"
                  onClick={() => onChangeStudio(env.id)}
                  title={env.name}
                  aria-label={`Switch background to ${env.name}`}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                    selected
                      ? studio.isDark
                        ? 'bg-white text-[#171717]'
                        : 'bg-[#171717] text-white'
                      : studio.isDark
                      ? 'text-white/75 hover:text-white'
                      : 'text-[#777777] hover:text-[#171717]'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/20"
                    style={{ backgroundColor: env.swatch }}
                  />
                  <span className="hidden sm:inline">{env.name}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleHotspots}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition-all ${
              showHotspots
                ? 'bg-[#B8DCCB] text-[#171717] border-[#99C9B2]'
                : studio.isDark
                ? 'bg-white/10 text-white border-white/15 hover:bg-white/20'
                : 'bg-white/85 text-[#171717] border-[#E9E9E5] hover:bg-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Hotspots</span>
          </button>
        </div>
      </div>

      {/* Loading Indicator while WebGL Scene Initializes */}
      {webglSupported && !isReady && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#F7F7F4]/90 backdrop-blur-sm">
          <div className="w-10 h-10 rounded-full border-2 border-[#171717]/15 border-t-[#171717] animate-spin mb-3" />
          <p className="text-xs font-medium tracking-wide uppercase text-[#777777]">
            Initializing SONIQ 3D Studio
          </p>
        </div>
      )}

      {/* 3D Canvas or Fallback */}
      {!webglSupported ? (
        <ProductFallback colorId={colorId} reason="webgl" />
      ) : (
        <WebGLErrorBoundary colorId={colorId}>
          <Canvas
            shadows
            dpr={isMobile ? [1, 1.5] : [1, 2]}
            camera={{ position: DEFAULT_CAMERA_POS, fov: 36, near: 0.1, far: 40 }}
            gl={{
              antialias: true,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.06,
            }}
            onCreated={() => setIsReady(true)}
            className="touch-none"
          >
            <color attach="background" args={[studio.canvasBg]} />

            <StudioLighting isDark={studio.isDark} />

            <Suspense fallback={null}>
              <ProductStage
                colorId={colorId}
                isCaseOpen={isCaseOpen}
                leftRemoved={leftRemoved}
                rightRemoved={rightRemoved}
                onToggleEarbud={onToggleEarbud}
                onLidProgress={onLidProgress}
                onEarbudProgress={onEarbudProgress}
                showHotspots={showHotspots}
                activeHotspotId={activeHotspot?.id}
                onSelectHotspot={onSelectHotspot}
                isDarkStudio={studio.isDark}
              />

              <ContactShadows
                position={[0, -0.74, 0]}
                opacity={studio.isDark ? 0.65 : 0.34}
                scale={5.8}
                blur={2.3}
                far={2.6}
                color={studio.isDark ? '#000000' : '#1b1d1b'}
              />
            </Suspense>

            <OrbitControls
              ref={controlsRef}
              makeDefault
              target={DEFAULT_CAMERA_TARGET}
              enablePan={false}
              enableDamping
              dampingFactor={0.07}
              rotateSpeed={0.85}
              zoomSpeed={0.8}
              minDistance={1.75}
              maxDistance={5.8}
              minPolarAngle={0.2}
              maxPolarAngle={Math.PI - 0.12}
              autoRotate={autoRotate}
              autoRotateSpeed={1.55}
            />

            <CameraRig
              cameraGoal={cameraGoal}
              onGoalReached={handleGoalReached}
              controlsRef={controlsRef}
              autoRotate={autoRotate}
            />
          </Canvas>
        </WebGLErrorBoundary>
      )}

      {/* Active Hotspot Callout Card */}
      {activeHotspot && (
        <div className="absolute bottom-14 left-4 right-4 sm:left-4 sm:right-auto sm:max-w-sm z-10 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E9E9E5] shadow-card">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#547365]">
                <Sparkles className="w-3 h-3" />
                Engineering Detail
              </span>
              <h4 className="font-display text-sm font-semibold text-[#171717] mt-0.5">
                {activeHotspot.title}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => onSelectHotspot(null)}
              aria-label="Close hotspot details"
              className="p-1 rounded-full text-[#777777] hover:text-[#171717] hover:bg-[#F7F7F4] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs leading-relaxed text-[#555555] mt-1.5">
            {activeHotspot.description}
          </p>
        </div>
      )}

      {/* Bottom Interactive Hint */}
      <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between text-[11px] pointer-events-none">
        <span
          className={`px-2.5 py-1 rounded-full backdrop-blur-sm ${
            studio.isDark
              ? 'bg-black/40 text-white/75'
              : 'bg-white/75 text-[#777777]'
          }`}
        >
          Drag to rotate • Scroll to zoom • Click earbuds to lift
        </span>
        <span
          className={`hidden sm:inline-block px-2.5 py-1 rounded-full backdrop-blur-sm ${
            studio.isDark
              ? 'bg-black/40 text-white/75'
              : 'bg-white/75 text-[#777777]'
          }`}
        >
          {isCaseOpen ? 'Case Open' : 'Case Closed'}
          {leftRemoved || rightRemoved
            ? ` • ${[leftRemoved && 'Left', rightRemoved && 'Right']
                .filter(Boolean)
                .join(' & ')} Out`
            : ''}
        </span>
      </div>
    </div>
  );
}
