import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLD_CENTERS } from '../cameraPath';

/**
 * WORLD 02 — THE THINKING DIMENSION
 * Surreal gravity-defying Escher-like floating arches, impossible stairways,
 * twisting sculptural Mobius/torus-knot core, and interconnected silver pathways.
 */
export function WorldThinking({ isMobile }: { isMobile: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const shardGroup = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);

  const stairs = useMemo(() => Array.from({ length: 14 }, (_, i) => i), []);
  const shards = useMemo(() => {
    const count = isMobile ? 16 : 32;
    return Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2;
      const r = 9 + (i % 4) * 3.6;
      return {
        pos: [
          Math.cos(a) * r,
          (Math.sin(i * 1.9) * 8.5),
          Math.sin(a) * r,
        ] as [number, number, number],
        rot: [i * 0.4, i * 0.7, i * 0.3] as [number, number, number],
        scale: 0.35 + (i % 5) * 0.16,
      };
    });
  }, [isMobile]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.18;
      coreRef.current.rotation.y = t * 0.24;
    }
    if (ringsRef.current) {
      ringsRef.current.children.forEach((child, idx) => {
        child.rotation.z = t * (idx % 2 === 0 ? 0.08 : -0.1) + idx * 0.5;
        child.rotation.y = Math.sin(t * 0.15 + idx) * 0.25;
      });
    }
    if (shardGroup.current) {
      shardGroup.current.rotation.y = t * 0.04;
    }
  });

  const c = WORLD_CENTERS.thinking;

  return (
    <group
      position={[c.x, c.y + (isMobile ? 2.4 : 0), c.z]}
      scale={isMobile ? 0.56 : 1}
    >
      {/* Central impossible sculptural knot */}
      <mesh ref={coreRef} castShadow>
        <torusKnotGeometry args={[3.2, 0.48, 160, 24, 3, 5]} />
        <meshPhysicalMaterial
          color="#c8d4e0"
          metalness={0.92}
          roughness={0.14}
          clearcoat={0.8}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Nested surreal architectural frames */}
      <group ref={ringsRef}>
        {[6.8, 9.6, 13.0].map((size, i) => (
          <mesh key={i} rotation={[i * 0.65, i * 0.5, i * 0.25]}>
            <torusGeometry args={[size, 0.12 - i * 0.02, 8, 4]} />
            <meshStandardMaterial
              color={i === 1 ? '#a9c4dc' : '#252c36'}
              metalness={0.88}
              roughness={0.26}
              emissive={i === 1 ? '#6e91b3' : '#000000'}
              emissiveIntensity={i === 1 ? 0.45 : 0}
            />
          </mesh>
        ))}
      </group>

      {/* Gravity-defying floating stair ribbon (normal & inverted) */}
      <group position={[-8.5, -4, 2]} rotation={[0.18, 0.6, 0.4]}>
        {stairs.map((idx) => (
          <mesh key={idx} position={[idx * 0.9, idx * 0.55, Math.sin(idx * 0.35) * 1.4]}>
            <boxGeometry args={[1.1, 0.16, 2.2]} />
            <meshStandardMaterial color="#181e27" metalness={0.78} roughness={0.32} />
          </mesh>
        ))}
      </group>

      <group position={[10, 6.2, -3]} rotation={[-2.95, -0.5, 0.35]}>
        {stairs.map((idx) => (
          <mesh key={idx} position={[idx * 0.85, idx * 0.48, Math.cos(idx * 0.35) * 1.2]}>
            <boxGeometry args={[1.0, 0.15, 2.0]} />
            <meshStandardMaterial color="#1b222d" metalness={0.78} roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* Interconnected floating walkways/bridges */}
      {[
        { pos: [0, -7.8, 0] as [number, number, number], rot: [0.1, 0.4, -0.15] as [number, number, number], len: 26 },
        { pos: [3, 8.8, -6] as [number, number, number], rot: [-0.15, -0.7, 0.25] as [number, number, number], len: 24 },
      ].map((b, i) => (
        <mesh key={i} position={b.pos} rotation={b.rot}>
          <boxGeometry args={[b.len, 0.22, 1.8]} />
          <meshStandardMaterial color="#10151c" metalness={0.85} roughness={0.28} />
        </mesh>
      ))}

      {/* Surreal floating polyhedral shards */}
      <group ref={shardGroup}>
        {shards.map((s, i) => (
          <mesh key={i} position={s.pos} rotation={s.rot} scale={s.scale}>
            {i % 2 === 0 ? <octahedronGeometry args={[1, 0]} /> : <tetrahedronGeometry args={[1, 0]} />}
            <meshStandardMaterial color={i % 4 === 0 ? '#a9c4dc' : '#1b2029'} metalness={0.9} roughness={0.22} />
          </mesh>
        ))}
      </group>

      <pointLight position={[6, 8, 8]} color="#b8d0e8" intensity={22} distance={36} decay={1.8} />
      <pointLight position={[-8, -5, -6]} color="#e0b882" intensity={10} distance={28} decay={2} />
    </group>
  );
}
