import * as THREE from 'three';

/**
 * Creates a procedural micro-matte roughness/bump canvas texture so polymer
 * shells have authentic bead-blasted anodized/matte consumer-electronics grain
 * without relying on external texture URLs.
 */
export function createMicroGrainTexture(size = 256, intensity = 16) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const imgData = ctx.createImageData(size, size);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * intensity;
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 255;
  }
  ctx.putImageData(imgData, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a high-resolution perforated acoustic speaker grille texture + bump map.
 */
export function createSpeakerMeshTexture(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#141518';
  ctx.fillRect(0, 0, size, size);

  const step = 12;
  for (let y = 0; y < size + step; y += step * 0.866) {
    const row = Math.round(y / (step * 0.866));
    const offset = row % 2 === 0 ? 0 : step * 0.5;
    for (let x = 0; x < size + step; x += step) {
      ctx.beginPath();
      ctx.arc(x + offset, y, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#050506';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(x + offset - 0.8, y - 0.8, 1.3, 0, Math.PI * 2);
      ctx.fillStyle = '#2d3038';
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a crisp transparent branding decal texture for SONIQ or L/R markings.
 */
export function createBrandDecalTexture(text, color = '#777777', fontSize = 54, letterSpacing = 12) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = color;
  ctx.font = `600 ${fontSize}px Inter, Manrope, system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const chars = text.split('');
  const totalWidth =
    chars.reduce((sum, ch) => sum + ctx.measureText(ch).width, 0) +
    Math.max(0, chars.length - 1) * letterSpacing;

  let cursorX = (canvas.width - totalWidth) / 2;
  for (const ch of chars) {
    const w = ctx.measureText(ch).width;
    ctx.fillText(ch, cursorX + w / 2, canvas.height / 2);
    cursorX += w + letterSpacing;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Builds a smooth pebble-like superellipsoid shell half (lower or upper) with a flat
 * seam face at the parting plane and subtle flat base on the lower half.
 *
 * @param {'lower'|'upper'} half
 */
export function createPebbleShellGeometry(half = 'lower') {
  const radialSegs = 80;
  const heightSegs = 40;

  // Dimensions in local case units
  const halfWidth = 0.86;   // X
  const halfDepth = 0.43;   // Z
  const seamY = 0.20;
  const bottomY = -0.72;
  const topY = 0.72;

  const yStart = half === 'lower' ? bottomY : seamY;
  const yEnd = half === 'lower' ? seamY : topY;

  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iy = 0; iy <= heightSegs; iy++) {
    const t = iy / heightSegs; // 0 -> 1 from bottom of half to top of half
    let y = THREE.MathUtils.lerp(yStart, yEnd, t);

    // Smooth dome profile factor along Y
    let profileScale;
    let squircleExp = 2.65;

    if (half === 'lower') {
      // Lower shell: flat-ish foot near t=0, curved lower cheek, straight/beveled lip near seam t=1
      if (t < 0.04) {
        // Flat base cap rings converging at center
        const capT = t / 0.04;
        profileScale = 0.34 * capT;
        y = bottomY;
      } else if (t < 0.38) {
        // Smooth rounded lower bowl
        const bowlT = (t - 0.04) / 0.34;
        const eased = Math.sin(bowlT * Math.PI * 0.5);
        profileScale = 0.34 + 0.66 * Math.pow(eased, 0.75);
      } else if (t < 0.96) {
        // Main ergonomic body walls with tiny taper
        const bodyT = (t - 0.38) / 0.58;
        profileScale = 1.0 - 0.015 * Math.pow(bodyT, 2);
      } else {
        // Subtle chamfered rim at parting seam
        const lipT = (t - 0.96) / 0.04;
        profileScale = 0.985 - 0.025 * lipT;
      }
    } else {
      // Upper lid: subtle chamfered rim at seam t=0, smooth dome curving to top pole at t=1
      if (t < 0.05) {
        const lipT = t / 0.05;
        profileScale = 0.96 + 0.03 * lipT;
      } else if (t > 0.985) {
        profileScale = 0.0001;
        y = topY;
      } else {
        const domeT = (t - 0.05) / 0.935;
        // Super-smooth rounded dome curve
        profileScale = 0.99 * Math.pow(Math.cos(domeT * Math.PI * 0.5), 0.58);
      }
    }

    for (let ix = 0; ix <= radialSegs; ix++) {
      const u = ix / radialSegs;
      const theta = u * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);

      // Superellipse formula for smooth pebble squircle cross-section
      const denom = Math.pow(
        Math.pow(Math.abs(cosT), squircleExp) + Math.pow(Math.abs(sinT), squircleExp),
        1 / squircleExp
      );

      const x = (cosT / denom) * halfWidth * profileScale;
      const z = (sinT / denom) * halfDepth * profileScale;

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

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Helper to create a rounded squircle 2D THREE.Shape.
 */
export function createSquircleShape(rx, rz, exp = 2.65, segments = 72) {
  const shape = new THREE.Shape();
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const denom = Math.pow(
      Math.pow(Math.abs(cosT), exp) + Math.pow(Math.abs(sinT), exp),
      1 / exp
    );
    const x = (cosT / denom) * rx;
    const y = (sinT / denom) * rz;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  return shape;
}

/**
 * Helper to create a keyhole-shaped cavity contour in 2D for an earbud well.
 */
export function createCavityHolePath(centerX, side = 'left') {
  const path = new THREE.Path();
  const dir = side === 'left' ? -1 : 1;
  const rx = 0.21;
  const rz = 0.22;
  const segs = 36;
  for (let i = 0; i <= segs; i++) {
    // Wind clockwise for Shape holes
    const theta = -(i / segs) * Math.PI * 2;
    const x = centerX + Math.cos(theta) * rx + dir * 0.015 * Math.sin(theta);
    const y = Math.sin(theta) * rz;
    if (i === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  return path;
}
