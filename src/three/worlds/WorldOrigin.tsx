import { useEffect, useMemo, useRef, Suspense } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import type { DefenderFinish } from '../../data/universe';
import { WORLD_CENTERS } from '../cameraPath';
import { createSoftGlowTexture, drawBrandBackdropCanvas } from '../textures';
import { LandRoverDefender } from './LandRoverDefender';

const WORDMARK_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const WORDMARK_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uTime;
  uniform float uReveal;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.004) discard;

    // Silky diagonal liquid-champagne specular light sweep across the letters
    float cycle = fract(uTime * 0.22);
    float sweepPos = -0.35 + cycle * 1.7;
    float diag = vUv.x + (vUv.y - 0.5) * 0.35;
    float dist = abs(diag - sweepPos);
    float shimmer = exp(-dist * dist * 68.0);

    // Secondary soft breathing warmth across the whole wordmark
    float breath = 0.94 + sin(uTime * 1.35) * 0.06;

    // Soft center-outward cinematic reveal mask on initial appearance
    float edgeMask = smoothstep(0.0, 0.2, 1.0 - abs(vUv.x - 0.5) * 2.0 * (1.0 - uReveal) - (1.0 - uReveal) * 0.15);

    vec3 highlight = vec3(1.0, 0.95, 0.84) * shimmer * 0.72;
    vec3 col = tex.rgb * breath + highlight * smoothstep(0.32, 0.78, tex.a);
    float alpha = tex.a * uReveal * edgeMask * 0.98;

    gl_FragColor = vec4(col, alpha);
  }
`;

/** Monumental animated architectural BHOWMAVERSE wordmark behind both Gagan & the Defender */
function BrandBackdropWordmark({
  isMobile,
  progressRef,
}: {
  isMobile: boolean;
  progressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseLineLRef = useRef<THREE.Mesh>(null);
  const pulseLineRRef = useRef<THREE.Mesh>(null);
  const sparkLRef = useRef<THREE.Mesh>(null);
  const sparkRRef = useRef<THREE.Mesh>(null);
  const revealRef = useRef(0);

  const { canvas, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 2048;
    c.height = 512;
    drawBrandBackdropCanvas(c);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return { canvas: c, texture: tex };
  }, []);

  const shaderMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: WORDMARK_VERT,
        fragmentShader: WORDMARK_FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uMap: { value: texture },
          uTime: { value: 0 },
          uReveal: { value: 0.01 },
        },
      }),
    [texture]
  );

  // Redraw once Google Fonts (Syne + JetBrains Mono) finish loading so exact display typography renders crisp
  useEffect(() => {
    let active = true;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!active) return;
        drawBrandBackdropCanvas(canvas);
        texture.needsUpdate = true;
      });
    }
    return () => {
      active = false;
      texture.dispose();
      shaderMat.dispose();
    };
  }, [canvas, texture, shaderMat]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const scrollLocal = THREE.MathUtils.clamp((progressRef.current - 0.125) / 0.12, -1, 1);
    const aspect = state.size.width / Math.max(1, state.size.height);

    // Smooth cinematic materialize reveal on mount
    revealRef.current = THREE.MathUtils.damp(revealRef.current, 1, 2.2, dt);
    shaderMat.uniforms.uTime.value = t;
    shaderMat.uniforms.uReveal.value = revealRef.current;

    if (groupRef.current) {
      const baseY = aspect < 1 ? 4.28 : 4.56;
      const baseScale = aspect < 1 ? THREE.MathUtils.clamp(aspect * 0.92, 0.36, 0.72) : Math.min(0.94, aspect * 0.62);
      groupRef.current.position.y =
        baseY + Math.sin(t * 0.6) * 0.065 + Math.abs(scrollLocal) * 0.22;
      groupRef.current.rotation.y = state.pointer.x * 0.045 - scrollLocal * 0.06;
      groupRef.current.rotation.x = -state.pointer.y * 0.018 + scrollLocal * 0.025;
      const breatheScale = baseScale * (1 + Math.sin(t * 0.85) * 0.008);
      groupRef.current.scale.setScalar(breatheScale);
    }

    // Subtle animated flanking champagne energy lines & gliding beacon sparks
    const barPulse = 0.65 + Math.sin(t * 1.9) * 0.35;
    if (pulseLineLRef.current) {
      (pulseLineLRef.current.material as THREE.MeshBasicMaterial).opacity = 0.32 + barPulse * 0.38;
      pulseLineLRef.current.scale.x = 0.85 + Math.sin(t * 1.4) * 0.18;
    }
    if (pulseLineRRef.current) {
      (pulseLineRRef.current.material as THREE.MeshBasicMaterial).opacity = 0.32 + barPulse * 0.38;
      pulseLineRRef.current.scale.x = 0.85 + Math.sin(t * 1.4 + Math.PI) * 0.18;
    }
    const glide = (Math.sin(t * 1.15) * 0.5 + 0.5) * 4.4;
    if (sparkLRef.current) sparkLRef.current.position.x = -6.6 + glide;
    if (sparkRRef.current) sparkRRef.current.position.x = 6.6 - glide;
  });

  return (
    <group
      ref={groupRef}
      position={isMobile ? [-0.05, 4.28, -3.55] : [-0.18, 4.56, -3.65]}
      scale={isMobile ? 0.42 : 0.94}
    >
      {/* Main animated liquid-champagne wordmark plane */}
      <mesh material={shaderMat}>
        <planeGeometry args={[15.2, 3.8]} />
      </mesh>

      {/* Animated flanking champagne accent rails beneath wordmark */}
      <mesh ref={pulseLineLRef} position={[-4.5, -1.42, 0.02]}>
        <planeGeometry args={[4.4, 0.024]} />
        <meshBasicMaterial color="#e0b882" transparent opacity={0.5} depthWrite={false} />
      </mesh>
      <mesh ref={pulseLineRRef} position={[4.5, -1.42, 0.02]}>
        <planeGeometry args={[4.4, 0.024]} />
        <meshBasicMaterial color="#e0b882" transparent opacity={0.5} depthWrite={false} />
      </mesh>

      {/* Gliding luminous champagne beacon pips traveling inward/outward */}
      <mesh ref={sparkLRef} position={[-5.2, -1.42, 0.04]}>
        <circleGeometry args={[0.055, 16]} />
        <meshBasicMaterial color="#fff3d6" transparent opacity={0.92} depthWrite={false} />
      </mesh>
      <mesh ref={sparkRRef} position={[5.2, -1.42, 0.04]}>
        <circleGeometry args={[0.055, 16]} />
        <meshBasicMaterial color="#fff3d6" transparent opacity={0.92} depthWrite={false} />
      </mesh>
    </group>
  );
}

interface WorldOriginProps {
  isMobile: boolean;
  defenderFinish: DefenderFinish;
  headlightsOn: boolean;
  progressRef: React.MutableRefObject<number>;
}

/** Soft dark elliptical contact shadow texture so Gagan's shoes sit physically grounded on the floor */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 64, 8, 128, 64, 118);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.78)');
  grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.36)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.save();
  ctx.scale(1, 0.52);
  ctx.translate(0, 60);
  ctx.fillRect(0, 0, 256, 256);
  ctx.restore();
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

/**
 * Pure transparent full-body portrait cutout of Gagan with subtle 3D sculpted
 * relief curvature, stacked silhouette thickness layers, and smooth scroll +
 * pointer 3D parallax so he feels physically dimensional while scrolling.
 */
function GaganPortraitCutout({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  progressRef,
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  progressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const shadowRef = useRef<THREE.Mesh>(null);
  const auraRef = useRef<THREE.Mesh>(null);
  const floorRingRef = useRef<THREE.Mesh>(null);
  const tex = useLoader(THREE.TextureLoader, '/reference/BHOWMA-PHOTO.png');
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  const shadowTex = useMemo(() => createContactShadowTexture(), []);
  const rimGlowTex = useMemo(() => createSoftGlowTexture(), []);

  // Gentle convex 3D bas-relief geometry so light wraps naturally around Gagan while scrolling
  const reliefGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1.76, 3.12, 20, 28);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const nx = x / 0.88; // -1..1 across width
      const ny = y / 1.56; // -1..1 across height
      // Subtle forward dome across torso/shoulders, flattening gently near shoes
      const curveX = Math.max(0, 1 - nx * nx) * 0.085;
      const curveY = 0.72 + 0.28 * (1 - Math.abs(ny + 0.15) * 0.65);
      pos.setZ(i, curveX * Math.max(0.25, curveY));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      shadowTex.dispose();
      rimGlowTex.dispose();
      reliefGeo.dispose();
    };
  }, [shadowTex, rimGlowTex, reliefGeo]);

  // Smooth scroll-linked & pointer-reactive 3D turn + depth parallax
  useFrame((state, rawDelta) => {
    if (!groupRef.current) return;
    const dt = Math.min(rawDelta, 0.05);
    const clock = state.clock.elapsedTime;
    const t = progressRef.current;

    // Normalize scroll progress across World 01 (0.04..0.24) centered around hero focus (0.125)
    const scrollLocal = THREE.MathUtils.clamp((t - 0.125) / 0.12, -1, 1);

    const targetRotY = rotation[1] - scrollLocal * 0.22 + state.pointer.x * 0.105;
    const targetRotX = rotation[0] + scrollLocal * 0.045 - state.pointer.y * 0.032;
    const targetZ = position[2] + Math.abs(scrollLocal) * 0.36;
    const targetX = position[0] + scrollLocal * 0.18;
    const idleLift = Math.sin(clock * 1.15) * 0.012;

    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 4.2, dt);
    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 4.2, dt);
    groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX, 3.8, dt);
    groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetZ, 3.8, dt);
    groupRef.current.position.y = position[1] + idleLift;

    if (shadowRef.current) {
      shadowRef.current.position.y = 0.018 - idleLift;
      const s = 1 + Math.abs(scrollLocal) * 0.08;
      shadowRef.current.scale.set(s, s, 1);
    }
    if (auraRef.current) {
      (auraRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.16 + Math.sin(clock * 1.35) * 0.045;
    }
    if (floorRingRef.current) {
      floorRingRef.current.position.y = 0.014 - idleLift;
      floorRingRef.current.rotation.z = clock * 0.28;
      (floorRingRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.34 + Math.sin(clock * 1.6) * 0.12;
    }
  });

  const depthSlices = [
    { z: -0.016, color: '#1b1f27', opacity: 0.92, emissive: '#000000', emInt: 0 },
    { z: -0.032, color: '#13161d', opacity: 0.88, emissive: '#000000', emInt: 0 },
    { z: -0.048, color: '#0d0f15', opacity: 0.84, emissive: '#000000', emInt: 0 },
    { z: -0.068, color: '#cfa66c', opacity: 0.72, emissive: '#a87d45', emInt: 0.45 }, // warm luxury champagne edge rim!
  ];

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      {/* Soft grounded contact shadow tracking Gagan dynamically */}
      <mesh ref={shadowRef} position={[0, 0.018, 0.04]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.65, 0.92]} />
        <meshBasicMaterial
          map={shadowTex}
          transparent
          depthWrite={false}
          opacity={0.92}
        />
      </mesh>

      {/* Subtle rotating champagne floor spotlight ring anchoring Gagan stylishly */}
      <mesh ref={floorRingRef} position={[0, 0.014, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.76, 0.79, 64, 1, 0, Math.PI * 1.65]} />
        <meshBasicMaterial
          color="#e0b882"
          transparent
          opacity={0.4}
          depthWrite={false}
        />
      </mesh>

      {/* Soft cinematic warm rim backlight halo behind Gagan's shoulders */}
      <mesh ref={auraRef} position={[0, 1.72, -0.18]}>
        <planeGeometry args={[2.55, 3.0]} />
        <meshBasicMaterial
          map={rimGlowTex}
          color="#e6be86"
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Stacked silhouette relief layers creating genuine 3D physical thickness + champagne edge rim */}
      {depthSlices.map((slice, idx) => (
        <mesh key={idx} geometry={reliefGeo} position={[0, 1.5, slice.z]}>
          <meshStandardMaterial
            map={tex}
            color={slice.color}
            emissive={slice.emissive}
            emissiveIntensity={slice.emInt}
            transparent
            alphaTest={0.22}
            roughness={0.82}
            metalness={0.35}
            opacity={slice.opacity}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Crisp sculpted front cutout with full completed loafers */}
      <mesh geometry={reliefGeo} position={[0, 1.5, 0]}>
        <meshStandardMaterial
          map={tex}
          transparent
          alphaTest={0.14}
          roughness={0.72}
          metalness={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

/**
 * WORLD 01 — THE ORIGIN (Main Showcase Stage)
 * Obsidian luxury showroom staging Gagan's portrait monolith side-by-side
 * with the Land Rover Defender 110 beneath softbox studio lighting and
 * monumental horizon eclipse rings.
 */
export function WorldOrigin({ isMobile, defenderFinish, headlightsOn, progressRef }: WorldOriginProps) {
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const floatsRef = useRef<THREE.Group>(null);
  const glowTex = useMemo(() => createSoftGlowTexture(), []);

  useEffect(() => {
    return () => {
      glowTex.dispose();
    };
  }, [glowTex]);

  const monoliths = useMemo(() => {
    const items: Array<{ pos: [number, number, number]; scale: [number, number, number]; rot: number }> = [];
    const count = isMobile ? 10 : 16;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      // Leave a wide unobstructed cathedral entrance arc facing +Z camera
      if (Math.sin(angle) > 0.36 && Math.abs(Math.cos(angle)) < 0.85) continue;
      const radius = 16.5 + (i % 3) * 3.4;
      items.push({
        pos: [Math.cos(angle) * radius, i % 2 === 0 ? 1.5 : -0.5, Math.sin(angle) * radius],
        scale: [1.1 + (i % 3) * 0.45, 9.5 + (i % 4) * 4.5, 1.3],
        rot: angle,
      });
    }
    return items;
  }, [isMobile]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.05;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.035;
    }
    if (floatsRef.current) {
      floatsRef.current.children.forEach((child, idx) => {
        child.position.y += Math.sin(t * 0.55 + idx * 1.3) * 0.0022;
        child.rotation.y = t * 0.12 + idx;
      });
    }
  });

  const c = WORLD_CENTERS.origin;

  return (
    <group position={[c.x, c.y, c.z]}>
      {/* Grand smooth satin obsidian showroom platform (zero pixelated reflection edges) */}
      <mesh position={[0, -0.35, 0]} receiveShadow>
        <cylinderGeometry args={[13.2, 14.2, 0.7, 96]} />
        <meshStandardMaterial color="#090b10" metalness={0.55} roughness={0.48} />
      </mesh>
      {/* Fine architectural champagne & titanium floor inlays framing the giant flagship Defender & Gagan */}
      <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[7.8, 7.86, 108]} />
        <meshBasicMaterial color="#e0b882" transparent opacity={0.48} />
      </mesh>
      <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[11.0, 11.04, 108]} />
        <meshBasicMaterial color="#9fb0c2" transparent opacity={0.28} />
      </mesh>
      {/* Subtle floor seam strip linking the Defender and Gagan's monolith */}
      <mesh position={[-0.25, 0.007, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[9.4, 0.025]} />
        <meshBasicMaterial color="#e0b882" transparent opacity={0.32} />
      </mesh>

      {/* Hero Composition: Gagan standing seamlessly IN FRONT of a MASSIVE flagship Land Rover Defender 110 V8/OCTA */}
      <group
        scale={isMobile ? 0.48 : 1}
        position={isMobile ? [0, 0.92, -0.35] : [0, 0, 0]}
      >
        {/* Dedicated grounded plinth disc on mobile */}
        {isMobile && (
          <group position={[-0.25, -0.08, 0.25]}>
            <mesh receiveShadow>
              <cylinderGeometry args={[6.2, 6.5, 0.18, 72]} />
              <meshStandardMaterial color="#0a0c12" metalness={0.62} roughness={0.42} />
            </mesh>
            <mesh position={[0, 0.095, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[6.06, 6.13, 72]} />
              <meshBasicMaterial color="#e0b882" transparent opacity={0.55} />
            </mesh>
          </group>
        )}

        {/* Flagship BIG Land Rover Defender 110 V8/OCTA positioned right behind Gagan */}
        <group
          position={isMobile ? [-1.35, 0, -1.05] : [-1.42, 0, -1.35]}
          rotation={[0, 0.66, 0]}
          scale={isMobile ? 1.42 : 1.58}
        >
          <LandRoverDefender finish={defenderFinish} headlightsOn={headlightsOn} />
        </group>

        {/* Gagan's larger, styled 3D-parallax cutout standing directly IN FRONT of the Defender */}
        <Suspense fallback={null}>
          <GaganPortraitCutout
            position={isMobile ? [2.25, 0, 2.22] : [2.32, 0, 2.48]}
            rotation={[0, -0.1, 0]}
            scale={isMobile ? 1.2 : 1.3}
            progressRef={progressRef}
          />
        </Suspense>
      </group>

      {/* Monumental animated styled BHOWMAVERSE wordmark behind BOTH Gagan's photo & the Defender */}
      <BrandBackdropWordmark isMobile={isMobile} progressRef={progressRef} />

      {/* Monumental celestial eclipse rings framing behind the wordmark & hero pair */}
      <mesh ref={ringARef} position={[-0.18, 3.25, -4.35]}>
        <torusGeometry args={[7.8, 0.055, 14, 128]} />
        <meshStandardMaterial color="#b8c2cc" metalness={0.96} roughness={0.18} />
      </mesh>
      <mesh ref={ringBRef} position={[-0.18, 3.25, -4.7]}>
        <torusGeometry args={[8.85, 0.032, 12, 128]} />
        <meshStandardMaterial
          color="#e0b882"
          emissive="#e0b882"
          emissiveIntensity={1.15}
          toneMapped={false}
        />
      </mesh>

      {/* Overhead automotive studio softbox light strips casting crisp reflections across the Defender & floor */}
      {[-3.4, 0.2, 3.4].map((x, i) => (
        <group key={i} position={[x, 6.4, -0.2]}>
          <mesh>
            <boxGeometry args={[i === 1 ? 1.5 : 0.42, 0.12, 10.6]} />
            <meshStandardMaterial color="#14171c" metalness={0.82} roughness={0.38} />
          </mesh>
          <mesh position={[0, -0.07, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[i === 1 ? 1.32 : 0.28, 10.2]} />
            <meshBasicMaterial color={i === 2 ? '#f7e9d4' : '#f2eee8'} toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Surrounding brutalist obsidian colonnade */}
      {monoliths.map((m, i) => (
        <group key={i} position={m.pos} rotation={[0, -m.rot, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={m.scale} />
            <meshStandardMaterial color="#0b0d11" metalness={0.8} roughness={0.38} />
          </mesh>
          {i % 3 === 0 && (
            <mesh position={[0, m.scale[1] * 0.48, m.scale[2] * 0.51]}>
              <boxGeometry args={[m.scale[0] * 0.55, 0.08, 0.04]} />
              <meshStandardMaterial
                color="#e0b882"
                emissive="#e0b882"
                emissiveIntensity={1.6}
                toneMapped={false}
              />
            </mesh>
          )}
        </group>
      ))}

      {/* Floating abstract architectural sculptures framing well outside BHOWMAVERSE */}
      <group ref={floatsRef}>
        {[
          [-9.0, 5.8, -3.4, 0.44],
          [8.8, 5.6, -2.8, 0.42],
          [-7.6, 7.2, 1.8, 0.28],
          [7.8, 7.0, 2.2, 0.3],
        ].map(([x, y, z, s], i) => (
          <mesh key={i} position={[x, y, z]}>
            <octahedronGeometry args={[s, 0]} />
            <meshStandardMaterial color="#c4ccd4" metalness={0.94} roughness={0.18} />
          </mesh>
        ))}
      </group>

      {/* Soft feathered atmospheric radial glow behind both heroes (zero hard cone edges) */}
      <mesh position={[0, 2.8, -4.6]}>
        <planeGeometry args={[20, 14]} />
        <meshBasicMaterial
          map={glowTex}
          color="#e5c08e"
          transparent
          opacity={0.14}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Even sculpted studio lighting (richer front-left fill reveals metallic paint, DEFENDER badge & twin-spoke alloys) */}
      <pointLight position={[5.0, 4.8, 8.6]} color="#fff1dc" intensity={26} distance={32} decay={1.6} />
      <pointLight position={[-4.8, 4.5, 8.0]} color="#f6efe4" intensity={28} distance={32} decay={1.55} />
      <pointLight position={[-6.4, 1.9, 4.8]} color="#d8e3ef" intensity={22} distance={26} decay={1.6} />
      <pointLight position={[-6.8, 3.0, -3.6]} color="#8fb3d8" intensity={22} distance={28} decay={1.7} />
      <pointLight position={[0.4, 6.8, -3.0]} color="#e0b882" intensity={18} distance={30} decay={1.7} />
    </group>
  );
}
