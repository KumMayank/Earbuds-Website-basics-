import React, { useMemo, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { COLOR_VARIANTS } from '../../data/productData';
import {
  createMicroGrainTexture,
  createSpeakerMeshTexture,
  createBrandDecalTexture,
} from './proceduralTextures';

/**
 * Custom smooth ergonomic earbud acoustic head geometry:
 * sculpted rounded bean/teardrop shell with smooth normals.
 */
function createEarbudHeadGeometry() {
  const geo = new THREE.SphereGeometry(0.175, 48, 36);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    // Ergonomic proportions: slightly taller & deeper, sculpted inner cheek
    v.x *= 0.96;
    v.y *= 1.06;
    v.z *= 1.18;

    // Gentle flattening on outer touch-facing back-side (negative Z / outer X)
    if (v.z < -0.05) {
      v.z = -0.05 + (v.z + 0.05) * 0.72;
    }

    // Subtle taper toward the bottom stem junction
    if (v.y < 0) {
      const t = Math.min(1, Math.abs(v.y) / 0.19);
      const pinch = 1 - 0.16 * t * t;
      v.x *= pinch;
      v.z *= pinch;
    }

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Custom contoured stem geometry with rounded oval-squircle cross-section,
 * gentle taper, and subtle outer touch-control facet.
 */
function createEarbudStemGeometry() {
  const radialSegs = 40;
  const heightSegs = 28;
  const stemHeight = 0.44; // spans y = -0.04 down to y = -0.48
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const t = iy / heightSegs; // 0 = bottom cap, 1 = top junction
    const y = -0.48 + t * stemHeight;

    // Rounded bottom tip dome + slight flare at top junction
    let scale = 1.0;
    if (t < 0.12) {
      const capT = t / 0.12;
      scale = Math.sin(capT * Math.PI * 0.5) * 0.86;
    } else if (t < 0.85) {
      const midT = (t - 0.12) / 0.73;
      scale = 0.86 + 0.14 * midT;
    } else {
      const topT = (t - 0.85) / 0.15;
      scale = 1.0 + 0.18 * Math.pow(topT, 1.5);
    }

    const rx = 0.058 * scale;
    const rz = 0.072 * scale;

    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs;
      const theta = u * Math.PI * 2;
      let x = Math.cos(theta) * rx;
      let z = Math.sin(theta) * rz;

      // Subtle flat ergonomic touch-control facet on the outer-front side
      if (z > rz * 0.58 && t > 0.22 && t < 0.88) {
        z = rz * 0.58 + (z - rz * 0.58) * 0.35;
      }

      positions.push(x, y, z);
      uvs.push(u, t);
    }
  }

  const stride = radialSegs + 1;
  for (let iy = 0; iy < heightSegs; iy++) {
    for (let ix = 0; ix < radialSegs; ix++) {
      const a = iy * stride + ix;
      const b = a + 1;
      const c = (iy + 1) * stride + ix;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Custom LatheGeometry for a realistic soft mushroom-flange silicone ear tip
 * with hollow inner lip.
 */
function createSiliconeTipGeometry() {
  const points = [
    new THREE.Vector2(0.044, -0.015), // inner stem collar base
    new THREE.Vector2(0.048, 0.055),  // inner bore wall
    new THREE.Vector2(0.056, 0.088),  // inner nozzle lip
    new THREE.Vector2(0.074, 0.095),  // front rounded cushion crest
    new THREE.Vector2(0.112, 0.068),  // outer umbrella shoulder
    new THREE.Vector2(0.126, 0.022),  // widest silicone skirt
    new THREE.Vector2(0.116, -0.022), // tucked rear edge
    new THREE.Vector2(0.092, -0.028), // underside return curve
    new THREE.Vector2(0.064, 0.018),  // inner hollow cavity
    new THREE.Vector2(0.048, -0.015), // close profile
  ];

  const geo = new THREE.LatheGeometry(points, 48);
  geo.computeVertexNormals();
  return geo;
}

export default function EarbudModel({
  side = 'left',
  colorId = 'cloud-white',
  isRemoved = false,
  isCaseOpen = false,
  onToggle = null,
  onAnimationProgress = null,
}) {
  const mirror = side === 'left' ? -1 : 1;
  const groupRef = useRef();
  const progressRef = useRef(isRemoved ? 1 : 0);
  const [hovered, setHovered] = useState(false);

  const variant = COLOR_VARIANTS[colorId] || COLOR_VARIANTS['cloud-white'];

  // Target colors for smooth interpolation without reloading the scene
  const targetColors = useMemo(
    () => ({
      body: new THREE.Color(variant.materials.earbudBody),
      tip: new THREE.Color(variant.materials.siliconeTip),
      metal: new THREE.Color(variant.materials.metalContacts),
      mesh: new THREE.Color(variant.materials.speakerMesh),
    }),
    [variant]
  );

  // Procedural geometries & textures (created once, disposed on unmount)
  const assets = useMemo(() => {
    const headGeo = createEarbudHeadGeometry();
    const stemGeo = createEarbudStemGeometry();
    const tipGeo = createSiliconeTipGeometry();
    const nozzleGeo = new THREE.CylinderGeometry(0.052, 0.066, 0.11, 32);
    const grilleGeo = new THREE.CircleGeometry(0.046, 32);
    const outerVentGeo = new THREE.CapsuleGeometry(0.015, 0.045, 8, 16);
    const contactRingGeo = new THREE.TorusGeometry(0.044, 0.009, 14, 32);
    const contactPadGeo = new THREE.CapsuleGeometry(0.014, 0.026, 8, 14);
    const micPinGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.015, 16);
    const decalPlaneGeo = new THREE.PlaneGeometry(0.075, 0.02);

    const grainTex = createMicroGrainTexture(256, 14);
    const speakerTex = createSpeakerMeshTexture(256);
    const sideLabelTex = createBrandDecalTexture(side === 'left' ? 'L' : 'R', '#7B7D82', 64, 0);

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(variant.materials.earbudBody),
      roughness: 0.34,
      metalness: 0.04,
      clearcoat: 0.14,
      clearcoatRoughness: 0.38,
      roughnessMap: grainTex,
      bumpMap: grainTex,
      bumpScale: 0.0012,
    });

    const tipMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(variant.materials.siliconeTip),
      roughness: 0.44,
      metalness: 0.0,
      sheen: 0.45,
      sheenRoughness: 0.55,
      sheenColor: new THREE.Color('#ffffff'),
      clearcoat: 0.06,
      side: THREE.DoubleSide,
    });

    const metalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(variant.materials.metalContacts),
      metalness: 0.92,
      roughness: 0.2,
    });

    const meshMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#ffffff'),
      map: speakerTex,
      bumpMap: speakerTex,
      bumpScale: 0.004,
      metalness: 0.5,
      roughness: 0.55,
    });

    const darkRecessMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#18191C'),
      roughness: 0.65,
      metalness: 0.25,
    });

    const labelMat = new THREE.MeshBasicMaterial({
      map: sideLabelTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

    return {
      headGeo,
      stemGeo,
      tipGeo,
      nozzleGeo,
      grilleGeo,
      outerVentGeo,
      contactRingGeo,
      contactPadGeo,
      micPinGeo,
      decalPlaneGeo,
      grainTex,
      speakerTex,
      sideLabelTex,
      bodyMat,
      tipMat,
      metalMat,
      meshMat,
      darkRecessMat,
      labelMat,
    };
  }, [side]);

  // Dispose Three.js geometries, materials, and textures on unmount
  useEffect(() => {
    return () => {
      assets.headGeo.dispose();
      assets.stemGeo.dispose();
      assets.tipGeo.dispose();
      assets.nozzleGeo.dispose();
      assets.grilleGeo.dispose();
      assets.outerVentGeo.dispose();
      assets.contactRingGeo.dispose();
      assets.contactPadGeo.dispose();
      assets.micPinGeo.dispose();
      assets.decalPlaneGeo.dispose();
      assets.grainTex.dispose();
      assets.speakerTex.dispose();
      assets.sideLabelTex.dispose();
      assets.bodyMat.dispose();
      assets.tipMat.dispose();
      assets.metalMat.dispose();
      assets.meshMat.dispose();
      assets.darkRecessMat.dispose();
      assets.labelMat.dispose();
    };
  }, [assets]);

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  // Pre-allocated vectors for frame loop (zero GC churn)
  const dockedPos = useMemo(() => new THREE.Vector3(mirror * 0.34, 0.22, 0.0), [mirror]);
  const liftPos = useMemo(() => new THREE.Vector3(mirror * 0.38, 0.86, 0.06), [mirror]);
  const showcasePos = useMemo(() => new THREE.Vector3(mirror * 0.74, 1.06, 0.28), [mirror]);
  const tempPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Smooth color transitions across all materials
    const lerpSpeed = dt * 8;
    assets.bodyMat.color.lerp(targetColors.body, lerpSpeed);
    assets.tipMat.color.lerp(targetColors.tip, lerpSpeed);
    assets.metalMat.color.lerp(targetColors.metal, lerpSpeed);

    // Animate removal / insertion trajectory
    const targetP = isRemoved ? 1 : 0;
    const prevP = progressRef.current;
    const diff = targetP - prevP;
    if (Math.abs(diff) > 0.0008) {
      const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 1.9);
      // Smooth exponential + linear blend
      progressRef.current = THREE.MathUtils.lerp(prevP, targetP, 1 - Math.exp(-dt * 5.2));
      if (Math.abs(targetP - progressRef.current) < 0.002) {
        progressRef.current = targetP;
      }
      if (onAnimationProgress) {
        onAnimationProgress(side, progressRef.current);
      }
    } else {
      progressRef.current = targetP;
    }

    const p = progressRef.current;
    if (!groupRef.current) return;

    // Two-stage smooth trajectory:
    // Stage 1 (0 -> 0.42): vertical lift out of the case cavity
    // Stage 2 (0.42 -> 1): arc outward into angled floating product showcase
    if (p <= 0.42) {
      const u = THREE.MathUtils.smoothstep(p / 0.42, 0, 1);
      tempPos.lerpVectors(dockedPos, liftPos, u);
    } else {
      const u = THREE.MathUtils.smoothstep((p - 0.42) / 0.58, 0, 1);
      tempPos.lerpVectors(liftPos, showcasePos, u);
      tempPos.y += Math.sin(u * Math.PI) * 0.12;
    }

    // Gentle floating breath when hovering in showcase position
    const floatOffset =
      p > 0.92
        ? Math.sin(state.clock.elapsedTime * 1.9 + (side === 'left' ? 0 : 1.1)) *
          0.024 *
          ((p - 0.92) / 0.08)
        : 0;

    groupRef.current.position.set(tempPos.x, tempPos.y + floatOffset, tempPos.z);

    // Smooth rotation from docked orientation to showcase inspection angle
    const dockedRotX = 0.05;
    const dockedRotY = mirror * 0.18;
    const dockedRotZ = mirror * -0.09;

    const showcaseRotX = 0.22;
    const showcaseRotY = mirror * -0.52;
    const showcaseRotZ = mirror * -0.18;

    const rotMix = THREE.MathUtils.smoothstep(p, 0.25, 1.0);
    groupRef.current.rotation.set(
      THREE.MathUtils.lerp(dockedRotX, showcaseRotX, rotMix),
      THREE.MathUtils.lerp(dockedRotY, showcaseRotY, rotMix),
      THREE.MathUtils.lerp(dockedRotZ, showcaseRotZ, rotMix)
    );

    const hoverScale = hovered && (isCaseOpen || isRemoved) ? 1.035 : 1.0;
    const currentScale = groupRef.current.scale.x;
    const nextScale = THREE.MathUtils.lerp(currentScale, hoverScale, dt * 10);
    groupRef.current.scale.setScalar(nextScale);
  });

  const handleClick = (e) => {
    e.stopPropagation();
    if (onToggle) onToggle(side);
  };

  return (
    <group
      ref={groupRef}
      name={`earbud-${side}`}
      onClick={handleClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* 1. Ergonomic In-Ear Acoustic Body */}
      <mesh
        geometry={assets.headGeo}
        material={assets.bodyMat}
        castShadow
        receiveShadow
      />

      {/* 2. Contoured Stem with Touch-Control Facet */}
      <mesh
        geometry={assets.stemGeo}
        material={assets.bodyMat}
        castShadow
        receiveShadow
      />

      {/* Subtle Touch-Control Accent Bar on Outer Stem */}
      <mesh
        position={[0, -0.22, 0.062]}
        material={assets.darkRecessMat}
      >
        <boxGeometry args={[0.016, 0.11, 0.008]} />
      </mesh>

      {/* 3. Angled Acoustic Nozzle + Soft Silicone Ear Tip + Fine Speaker Grille */}
      <group
        position={[mirror * -0.125, 0.015, 0.095]}
        rotation={[0.25, mirror * 0.35, mirror * 1.18]}
      >
        {/* Inner plastic acoustic nozzle */}
        <mesh
          geometry={assets.nozzleGeo}
          material={assets.bodyMat}
          position={[0, 0.035, 0]}
          castShadow
        />

        {/* Soft mushroom-flange silicone ear tip */}
        <mesh
          geometry={assets.tipGeo}
          material={assets.tipMat}
          position={[0, 0.05, 0]}
          castShadow
          receiveShadow
        />

        {/* Fine perforated dark speaker grille inside nozzle opening */}
        <mesh
          geometry={assets.grilleGeo}
          material={assets.meshMat}
          position={[0, 0.132, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </group>

      {/* 4. Outer ANC Acoustic Vent / Feedback Microphone Grille */}
      <mesh
        geometry={assets.outerVentGeo}
        material={assets.meshMat}
        position={[mirror * 0.145, 0.055, -0.06]}
        rotation={[0.2, mirror * 0.4, mirror * -0.35]}
      />

      {/* Secondary Top Pressure-Equalization Vent */}
      <mesh
        geometry={assets.micPinGeo}
        material={assets.darkRecessMat}
        position={[0, 0.175, -0.03]}
      />

      {/* 5. Metallic Charging Contacts at Stem Base */}
      <mesh
        geometry={assets.contactRingGeo}
        material={assets.metalMat}
        position={[0, -0.425, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />
      <mesh
        geometry={assets.contactPadGeo}
        material={assets.metalMat}
        position={[mirror * -0.025, -0.455, 0.02]}
        rotation={[0.2, 0, mirror * 0.18]}
      />
      <mesh
        geometry={assets.contactPadGeo}
        material={assets.metalMat}
        position={[mirror * 0.025, -0.455, -0.02]}
        rotation={[-0.2, 0, mirror * -0.18]}
      />

      {/* 6. Bottom Beamforming Voice Microphone Opening */}
      <mesh
        geometry={assets.micPinGeo}
        material={assets.darkRecessMat}
        position={[0, -0.478, 0.014]}
      />

      {/* 7. Subtle L / R Micro-Mark on Inner Stem */}
      <mesh
        geometry={assets.decalPlaneGeo}
        material={assets.labelMat}
        position={[mirror * -0.056, -0.15, 0.0]}
        rotation={[0, mirror * -Math.PI / 2, 0]}
      />
    </group>
  );
}
