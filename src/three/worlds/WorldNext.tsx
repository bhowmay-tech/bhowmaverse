import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLD_CENTERS } from '../cameraPath';
import { createSoftGlowTexture } from '../textures';

/**
 * WORLD 05 — THE NEXT DIMENSION
 * Infinite horizon with floating obsidian islands, ascending monolith gates,
 * colossal distant dimensional portal, and rising amber-gold stardust.
 */
export function WorldNext({ isMobile }: { isMobile: boolean }) {
  const portalOuter = useRef<THREE.Mesh>(null);
  const portalInner = useRef<THREE.Mesh>(null);
  const embersRef = useRef<THREE.Points>(null);

  const glowTex = useMemo(() => createSoftGlowTexture(), []);

  const islands = useMemo(
    () => [
      { pos: [-16, -2.5, -14] as [number, number, number], s: [7.5, 2.2, 6.2] as [number, number, number], rot: 0.3 },
      { pos: [17, -1.2, -18] as [number, number, number], s: [8.2, 2.6, 5.8] as [number, number, number], rot: -0.4 },
      { pos: [-11, 5.5, -30] as [number, number, number], s: [5.4, 1.8, 4.8] as [number, number, number], rot: 0.7 },
      { pos: [13, 7.2, -34] as [number, number, number], s: [6.0, 2.0, 5.2] as [number, number, number], rot: -0.2 },
      { pos: [0, -5.0, -8] as [number, number, number], s: [12.0, 1.4, 11.0] as [number, number, number], rot: 0.1 },
    ],
    []
  );

  const embersGeo = useMemo(() => {
    const count = isMobile ? 240 : 620;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 90;
      pos[i * 3 + 1] = Math.random() * 48 - 10;
      pos[i * 3 + 2] = -Math.random() * 88 + 12;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [isMobile]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    if (portalOuter.current) portalOuter.current.rotation.z = t * 0.065;
    if (portalInner.current) portalInner.current.rotation.z = -t * 0.13;
    if (embersRef.current) {
      embersRef.current.position.y = Math.sin(t * 0.25) * 1.8;
      embersRef.current.rotation.y += dt * 0.01;
    }
  });

  const c = WORLD_CENTERS.next;

  return (
    <group position={[c.x, c.y, c.z]}>
      {/* Colossal distant horizon portal (scaled & lifted gracefully on portrait mobile) */}
      <group
        position={[0, isMobile ? 9.5 : 5.2, -46]}
        scale={isMobile ? 0.68 : 1}
      >
        <mesh ref={portalOuter}>
          <torusGeometry args={[20.5, 0.55, 20, 128]} />
          <meshStandardMaterial color="#b8c2cc" metalness={0.94} roughness={0.22} />
        </mesh>
        <mesh ref={portalInner}>
          <torusGeometry args={[17.2, 0.14, 14, 128]} />
          <meshStandardMaterial color="#e6b87d" emissive="#e6b87d" emissiveIntensity={1.85} toneMapped={false} />
        </mesh>
        {/* Warm volumetric radial dawn horizon glow (soft feathered edges, no hard circle!) */}
        <mesh position={[0, 0, -1.6]}>
          <planeGeometry args={[62, 62]} />
          <meshBasicMaterial
            map={glowTex}
            color="#e6b87d"
            transparent
            opacity={0.34}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
        <mesh position={[0, 0, -3.2]}>
          <planeGeometry args={[92, 92]} />
          <meshBasicMaterial
            map={glowTex}
            color="#7a648a"
            transparent
            opacity={0.18}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Ascending dimensional monolith pylons leading to the portal */}
      {[-10, -5, 0, 5, 10].map((xOff, i) => (
        <group key={i} position={[xOff * 1.9, -2.5 + Math.abs(xOff) * 0.22, -16 - i * 3]}>
          <mesh>
            <boxGeometry args={[1.4, 8 + i * 2.2, 1.4]} />
            <meshStandardMaterial color="#0d0d13" metalness={0.86} roughness={0.34} />
          </mesh>
          <mesh position={[0, (8 + i * 2.2) * 0.5, 0]}>
            <boxGeometry args={[0.9, 0.08, 0.9]} />
            <meshStandardMaterial color="#e6b87d" emissive="#e6b87d" emissiveIntensity={1.4} toneMapped={false} />
          </mesh>
        </group>
      ))}

      {/* Floating obsidian islands */}
      {islands.map((isl, i) => (
        <group key={i} position={isl.pos} rotation={[0, isl.rot, 0]}>
          <mesh receiveShadow>
            <boxGeometry args={isl.s} />
            <meshStandardMaterial color="#0e0f14" metalness={0.78} roughness={0.44} />
          </mesh>
          {/* Tapered underside */}
          <mesh position={[0, -isl.s[1] * 1.35, 0]} rotation={[Math.PI, Math.PI / 4, 0]}>
            <coneGeometry args={[Math.min(isl.s[0], isl.s[2]) * 0.62, isl.s[1] * 1.9, 4]} />
            <meshStandardMaterial color="#09090d" metalness={0.72} roughness={0.55} />
          </mesh>
        </group>
      ))}

      {/* Ascending golden stardust */}
      <points ref={embersRef} geometry={embersGeo}>
        <pointsMaterial
          map={glowTex}
          color="#f0c992"
          size={0.34}
          transparent
          opacity={0.72}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <pointLight position={[0, 7, -34]} color="#f0c286" intensity={45} distance={90} decay={1.3} />
      <pointLight position={[-12, 10, -10]} color="#90a8cc" intensity={14} distance={48} decay={1.8} />
    </group>
  );
}
