import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { COLOR_VARIANTS } from '../../data/productData';
import {
  createMicroGrainTexture,
  createBrandDecalTexture,
  createPebbleShellGeometry,
  createSquircleShape,
  createCavityHolePath,
} from './proceduralTextures';

/**
 * Pill-shaped 2D outline for USB-C port bezel and LED lens.
 */
function createPillShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

/**
 * Deep contoured inner well for earbud storage inside the case.
 */
function createCavityTubGeometry() {
  const points = [
    new THREE.Vector2(0.001, -0.46), // closed floor center
    new THREE.Vector2(0.085, -0.46), // flat stem floor for charging pins
    new THREE.Vector2(0.115, -0.38), // lower stem taper
    new THREE.Vector2(0.155, -0.18), // mid transition
    new THREE.Vector2(0.205, -0.02), // upper cradle flare
    new THREE.Vector2(0.215, 0.01),  // rim lip
  ];
  const geo = new THREE.LatheGeometry(points, 40);
  geo.computeVertexNormals();
  return geo;
}

export default function ChargingCase({
  colorId = 'cloud-white',
  isOpen = false,
  onLidProgress = null,
}) {
  const lidHingeRef = useRef();
  const ledMatRef = useRef();
  const ledLightRef = useRef();
  const lidAngleRef = useRef(isOpen ? 1 : 0);

  const variant = COLOR_VARIANTS[colorId] || COLOR_VARIANTS['cloud-white'];

  const targetColors = useMemo(
    () => ({
      outer: new THREE.Color(variant.materials.caseOuter),
      inner: new THREE.Color(variant.materials.caseInner),
      hinge: new THREE.Color(variant.materials.hingeMetal),
      metal: new THREE.Color(variant.materials.metalContacts),
      usbRim: new THREE.Color(variant.materials.usbRim),
      brandInk: new THREE.Color(variant.materials.brandingInk),
    }),
    [variant]
  );

  const assets = useMemo(() => {
    const lowerShellGeo = createPebbleShellGeometry('lower');
    const upperShellGeo = createPebbleShellGeometry('upper');

    // Inner lower deck with two sculpted earbud holes
    const deckShape = createSquircleShape(0.805, 0.39, 2.65, 72);
    deckShape.holes.push(createCavityHolePath(-0.34, 'left'));
    deckShape.holes.push(createCavityHolePath(0.34, 'right'));
    const deckGeo = new THREE.ExtrudeGeometry(deckShape, {
      depth: 0.036,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 3,
      curveSegments: 36,
    });

    // Upper lid underside plate with contoured pockets matching the earbud heads
    const lidCeilingShape = createSquircleShape(0.80, 0.388, 2.65, 72);
    lidCeilingShape.holes.push(createCavityHolePath(-0.34, 'left'));
    lidCeilingShape.holes.push(createCavityHolePath(0.34, 'right'));
    const lidCeilingGeo = new THREE.ExtrudeGeometry(lidCeilingShape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 2,
      curveSegments: 36,
    });

    // Inner earbud storage wells + magnetic seating collars
    const cavityTubGeo = createCavityTubGeometry();
    const magneticCollarGeo = new THREE.TorusGeometry(0.195, 0.014, 16, 40);
    const chargingPinGeo = new THREE.CylinderGeometry(0.014, 0.016, 0.038, 16);
    const lidPocketDomeGeo = new THREE.SphereGeometry(0.21, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.5);

    // Precision rear barrel hinge
    const hingeBarrelGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.56, 32);
    const hingeCapGeo = new THREE.CylinderGeometry(0.044, 0.044, 0.03, 24);
    const hingeRecessGeo = new THREE.BoxGeometry(0.60, 0.06, 0.06);

    // USB-C bottom port assembly
    const usbOuterShape = createPillShape(0.28, 0.105, 0.052);
    const usbHole = createPillShape(0.22, 0.068, 0.034);
    usbOuterShape.holes.push(usbHole);
    const usbBezelGeo = new THREE.ExtrudeGeometry(usbOuterShape, {
      depth: 0.014,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 2,
    });
    const usbPocketGeo = new THREE.ExtrudeGeometry(usbHole, {
      depth: 0.03,
      bevelEnabled: false,
    });
    const usbTongueGeo = new THREE.BoxGeometry(0.145, 0.016, 0.032);

    // Front LED indicator
    const ledGeo = new THREE.SphereGeometry(0.022, 24, 24);
    const ledRingGeo = new THREE.TorusGeometry(0.025, 0.004, 12, 24);

    // Branding decals
    const brandPlaneGeo = new THREE.PlaneGeometry(0.46, 0.115);
    const sideBadgeGeo = new THREE.PlaneGeometry(0.08, 0.03);

    const grainTex = createMicroGrainTexture(256, 15);
    const brandTex = createBrandDecalTexture('SONIQ', '#ffffff', 52, 16);
    const leftTex = createBrandDecalTexture('L', '#ffffff', 56, 0);
    const rightTex = createBrandDecalTexture('R', '#ffffff', 56, 0);

    const outerMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(variant.materials.caseOuter),
      roughness: 0.42,
      metalness: 0.03,
      clearcoat: 0.08,
      clearcoatRoughness: 0.45,
      roughnessMap: grainTex,
      bumpMap: grainTex,
      bumpScale: 0.0014,
    });

    const innerMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(variant.materials.caseInner),
      roughness: 0.48,
      metalness: 0.04,
      roughnessMap: grainTex,
    });

    const cavityMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(variant.materials.caseInner),
      roughness: 0.36,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });

    const hingeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(variant.materials.hingeMetal),
      metalness: 0.85,
      roughness: 0.28,
    });

    const pinMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#E3C57E'), // subtle gold-plated pogo charging pins
      metalness: 0.94,
      roughness: 0.18,
    });

    const usbRimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(variant.materials.usbRim),
      metalness: 0.88,
      roughness: 0.25,
    });

    const darkInnerMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#141518'),
      roughness: 0.72,
      metalness: 0.2,
    });

    const brandMat = new THREE.MeshBasicMaterial({
      map: brandTex,
      color: new THREE.Color(variant.materials.brandingInk),
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

    const leftMarkMat = new THREE.MeshBasicMaterial({
      map: leftTex,
      color: new THREE.Color(variant.materials.brandingInk),
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

    const rightMarkMat = new THREE.MeshBasicMaterial({
      map: rightTex,
      color: new THREE.Color(variant.materials.brandingInk),
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

    return {
      lowerShellGeo,
      upperShellGeo,
      deckGeo,
      lidCeilingGeo,
      cavityTubGeo,
      magneticCollarGeo,
      chargingPinGeo,
      lidPocketDomeGeo,
      hingeBarrelGeo,
      hingeCapGeo,
      hingeRecessGeo,
      usbBezelGeo,
      usbPocketGeo,
      usbTongueGeo,
      ledGeo,
      ledRingGeo,
      brandPlaneGeo,
      sideBadgeGeo,
      grainTex,
      brandTex,
      leftTex,
      rightTex,
      outerMat,
      innerMat,
      cavityMat,
      hingeMat,
      pinMat,
      usbRimMat,
      darkInnerMat,
      brandMat,
      leftMarkMat,
      rightMarkMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      assets.lowerShellGeo.dispose();
      assets.upperShellGeo.dispose();
      assets.deckGeo.dispose();
      assets.lidCeilingGeo.dispose();
      assets.cavityTubGeo.dispose();
      assets.magneticCollarGeo.dispose();
      assets.chargingPinGeo.dispose();
      assets.lidPocketDomeGeo.dispose();
      assets.hingeBarrelGeo.dispose();
      assets.hingeCapGeo.dispose();
      assets.hingeRecessGeo.dispose();
      assets.usbBezelGeo.dispose();
      assets.usbPocketGeo.dispose();
      assets.usbTongueGeo.dispose();
      assets.ledGeo.dispose();
      assets.ledRingGeo.dispose();
      assets.brandPlaneGeo.dispose();
      assets.sideBadgeGeo.dispose();
      assets.grainTex.dispose();
      assets.brandTex.dispose();
      assets.leftTex.dispose();
      assets.rightTex.dispose();
      assets.outerMat.dispose();
      assets.innerMat.dispose();
      assets.cavityMat.dispose();
      assets.hingeMat.dispose();
      assets.pinMat.dispose();
      assets.usbRimMat.dispose();
      assets.darkInnerMat.dispose();
      assets.brandMat.dispose();
      assets.leftMarkMat.dispose();
      assets.rightMarkMat.dispose();
    };
  }, [assets]);

  const ledIdleColor = useMemo(() => new THREE.Color('#696C70'), []);
  const ledActiveColor = useMemo(() => new THREE.Color('#7CECC0'), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const colorSpeed = dt * 8;

    assets.outerMat.color.lerp(targetColors.outer, colorSpeed);
    assets.innerMat.color.lerp(targetColors.inner, colorSpeed);
    assets.cavityMat.color.lerp(targetColors.inner, colorSpeed);
    assets.hingeMat.color.lerp(targetColors.hinge, colorSpeed);
    assets.usbRimMat.color.lerp(targetColors.usbRim, colorSpeed);
    assets.brandMat.color.lerp(targetColors.brandInk, colorSpeed);
    assets.leftMarkMat.color.lerp(targetColors.brandInk, colorSpeed);
    assets.rightMarkMat.color.lerp(targetColors.brandInk, colorSpeed);

    // Animate lid opening/closing around the rear hinge pivot
    const targetOpen = isOpen ? 1 : 0;
    const prevOpen = lidAngleRef.current;
    if (Math.abs(targetOpen - prevOpen) > 0.0008) {
      lidAngleRef.current = THREE.MathUtils.lerp(
        prevOpen,
        targetOpen,
        1 - Math.exp(-dt * 6.5)
      );
      if (Math.abs(targetOpen - lidAngleRef.current) < 0.002) {
        lidAngleRef.current = targetOpen;
      }
      if (onLidProgress) {
        onLidProgress(lidAngleRef.current);
      }
    } else {
      lidAngleRef.current = targetOpen;
    }

    if (lidHingeRef.current) {
      // Negative rotation around X lifts the front (+Z) of the lid upward & backward
      const maxAngle = -1.78; // ~102 degrees natural opening angle
      lidHingeRef.current.rotation.x = lidAngleRef.current * maxAngle;
    }

    // Illuminate LED indicator smoothly when case is open
    if (ledMatRef.current) {
      const pulse = isOpen ? 1.5 + Math.sin(state.clock.elapsedTime * 3.2) * 0.45 : 0.05;
      ledMatRef.current.emissive.lerp(isOpen ? ledActiveColor : ledIdleColor, dt * 6);
      ledMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        ledMatRef.current.emissiveIntensity,
        pulse,
        dt * 6
      );
      ledMatRef.current.color.lerp(isOpen ? ledActiveColor : ledIdleColor, dt * 6);
    }

    if (ledLightRef.current) {
      ledLightRef.current.intensity = THREE.MathUtils.lerp(
        ledLightRef.current.intensity,
        isOpen ? 0.35 : 0,
        dt * 6
      );
    }
  });

  return (
    <group name="charging-case">
      {/* ================= LOWER CASE BODY ================= */}
      <group name="case-lower-body">
        <mesh
          geometry={assets.lowerShellGeo}
          material={assets.outerMat}
          castShadow
          receiveShadow
        />

        {/* Inner Tray Deck with Two Recessed Earbud Cavities */}
        <mesh
          geometry={assets.deckGeo}
          material={assets.innerMat}
          position={[0, 0.16, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        />

        {/* Left & Right Sculpted Storage Cavities + Magnetic Collars + Charging Pins */}
        {[-0.34, 0.34].map((cx, idx) => (
          <group key={cx} position={[cx, 0.19, 0]}>
            {/* Deep sculpted cradle tub */}
            <mesh
              geometry={assets.cavityTubGeo}
              material={assets.cavityMat}
              receiveShadow
            />

            {/* Magnetic-looking seating ring around pocket rim */}
            <mesh
              geometry={assets.magneticCollarGeo}
              material={assets.innerMat}
              position={[0, 0.005, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              receiveShadow
            />

            {/* Dual gold-plated pogo charging pins inside stem floor */}
            <mesh
              geometry={assets.chargingPinGeo}
              material={assets.pinMat}
              position={[-0.026, -0.445, 0.018]}
            />
            <mesh
              geometry={assets.chargingPinGeo}
              material={assets.pinMat}
              position={[0.026, -0.445, -0.018]}
            />

            {/* Subtle L / R marking on deck next to cavity */}
            <mesh
              geometry={assets.sideBadgeGeo}
              material={idx === 0 ? assets.leftMarkMat : assets.rightMarkMat}
              position={[idx === 0 ? -0.24 : 0.24, 0.012, 0.16]}
              rotation={[-Math.PI / 2, 0, 0]}
            />
          </group>
        ))}

        {/* Front Status LED Indicator */}
        <group position={[0, 0.02, 0.422]}>
          <mesh geometry={assets.ledRingGeo} material={assets.hingeMat} />
          <mesh geometry={assets.ledGeo} scale={[1, 1, 0.55]}>
            <meshStandardMaterial
              ref={ledMatRef}
              color="#696C70"
              emissive="#696C70"
              emissiveIntensity={0.05}
              roughness={0.2}
            />
          </mesh>
          <pointLight
            ref={ledLightRef}
            position={[0, 0, 0.08]}
            color="#7CECC0"
            distance={0.9}
            intensity={0}
          />
        </group>

        {/* Subtle SONIQ Branding on Front Lower Shell */}
        <mesh
          geometry={assets.brandPlaneGeo}
          material={assets.brandMat}
          position={[0, -0.22, 0.415]}
        />

        {/* USB-C Charging Port Underneath */}
        <group position={[0, -0.719, 0]} rotation={[Math.PI / 2, 0, 0]}>
          {/* Metallic outer pill bezel */}
          <mesh
            geometry={assets.usbBezelGeo}
            material={assets.usbRimMat}
            position={[0, 0, -0.01]}
          />
          {/* Dark recessed inner socket */}
          <mesh
            geometry={assets.usbPocketGeo}
            material={assets.darkInnerMat}
            position={[0, 0, -0.032]}
          />
          {/* Internal PCB contact tongue */}
          <mesh
            geometry={assets.usbTongueGeo}
            material={assets.pinMat}
            position={[0, 0, -0.016]}
          />
        </group>

        {/* Rear Precision Hinge Barrel & Recess */}
        <group position={[0, 0.20, -0.412]}>
          <mesh
            geometry={assets.hingeRecessGeo}
            material={assets.darkInnerMat}
            position={[0, -0.01, 0.02]}
          />
          <mesh
            geometry={assets.hingeBarrelGeo}
            material={assets.hingeMat}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          />
          <mesh
            geometry={assets.hingeCapGeo}
            material={assets.usbRimMat}
            position={[-0.275, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
          />
          <mesh
            geometry={assets.hingeCapGeo}
            material={assets.usbRimMat}
            position={[0.275, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
          />
        </group>
      </group>

      {/* ================= UPPER LID ON HINGE PIVOT ================= */}
      <group
        ref={lidHingeRef}
        name="case-lid-hinge"
        position={[0, 0.20, -0.412]}
      >
        {/* Offset back to case local origin so rotation.x pivots accurately around the hinge */}
        <group position={[0, -0.20, 0.412]}>
          <mesh
            geometry={assets.upperShellGeo}
            material={assets.outerMat}
            castShadow
            receiveShadow
          />

          {/* Inner lid liner with earbud pocket openings */}
          <mesh
            geometry={assets.lidCeilingGeo}
            material={assets.innerMat}
            position={[0, 0.212, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            receiveShadow
          />

          {/* Concave sculpted lid clearance pockets */}
          {[-0.34, 0.34].map((cx) => (
            <mesh
              key={cx}
              geometry={assets.lidPocketDomeGeo}
              material={assets.cavityMat}
              position={[cx, 0.214, 0]}
              scale={[1.0, 1.32, 1.05]}
            />
          ))}
        </group>
      </group>
    </group>
  );
}
