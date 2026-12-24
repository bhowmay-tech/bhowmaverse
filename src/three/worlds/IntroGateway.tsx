import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WORLD_CENTERS } from '../cameraPath';
import { createSoftGlowTexture } from '../textures';

interface IntroGatewayProps {
  entered: boolean;
  progressRef: React.MutableRefObject<number>;
  isMobile: boolean;
}

/**
 * The opening dimension: colossal dark monolith gates flanking an enormous
 * concentric dimensional portal ring that awakens and slides apart as the
 * visitor enters BHOWMAVERSE.
 */
export function IntroGateway({ entered, progressRef, isMobile }: IntroGatewayProps) {
  const leftGate = useRef<THREE.Group>(null);
  const rightGate = useRef<THREE.Group>(null);
  const outerRing = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const coreLight = useRef<THREE.PointLight>(null);
  const dustRef = useRef<THREE.Points>(null);

  const glowTex = useMemo(() => createSoftGlowTexture(), []);
  const gateOpen = useRef(0);

  const dustGeo = useMemo(() => {
    const count = isMobile ? 260 : 680;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 44;
      positions[i * 3 + 1] = (Math.random() - 0.35) * 26;
      positions[i * 3 + 2] = Math.random() * 52 + 8;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    // Doors stay 100% sealed shut until the visitor enters the universe
    const targetOpen = entered || progressRef.current > 0.02 ? 1 : 0;
    gateOpen.current = THREE.MathUtils.damp(gateOpen.current, targetOpen, 2.0, dt);

    if (leftGate.current) leftGate.current.position.x = -7.1 - gateOpen.current * 14.5;
    if (rightGate.current) rightGate.current.position.x = 7.1 + gateOpen.current * 14.5;

    if (outerRing.current) {
      outerRing.current.rotation.z = t * 0.08;
    }
    if (innerRing.current) {
      innerRing.current.rotation.z = -t * 0.16;
      innerRing.current.rotation.x = Math.sin(t * 0.28) * 0.08;
    }
    if (coreLight.current) {
      coreLight.current.intensity = THREE.MathUtils.damp(
        coreLight.current.intensity,
        entered ? 28 : 14 + Math.sin(t * 1.1) * 3,
        2.5,
        dt
      );
    }
    if (dustRef.current) {
      dustRef.current.rotation.z = t * 0.015;
    }
  });

  const c = WORLD_CENTERS.gateway;

  return (
    <group position={[c.x, c.y, c.z]}>
      {/* Distant obsidian gateway floor runner */}
      <mesh position={[0, -5.2, 14]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[12, 64]} />
        <meshStandardMaterial color="#090b0f" metalness={0.82} roughness={0.28} />
      </mesh>
      {/* Subtle center guide seam */}
      <mesh position={[0, -5.18, 14]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.06, 56]} />
        <meshBasicMaterial color="#e0b882" transparent opacity={0.48} />
      </mesh>

      {/* Enormous outer dimensional frame pillars */}
      {[-15.5, 15.5].map((x, idx) => (
        <mesh key={idx} position={[x, 2, 0]} castShadow>
          <boxGeometry args={[3.4, 34, 4.8]} />
          <meshStandardMaterial color="#0b0d11" metalness={0.88} roughness={0.32} />
        </mesh>
      ))}
      <mesh position={[0, 17.5, 0]}>
        <boxGeometry args={[34.4, 3.2, 4.8]} />
        <meshStandardMaterial color="#0b0d11" metalness={0.88} roughness={0.32} />
      </mesh>

      {/* Sliding monolithic blast-doors — totally sealed flush from pillar to pillar & floor to lintel */}
      <group ref={leftGate} position={[-7.1, 1.5, 1.1]}>
        <mesh>
          <boxGeometry args={[14.2, 34, 1.3]} />
          <meshStandardMaterial color="#090a0d" metalness={0.86} roughness={0.36} />
        </mesh>
        {/* Warm recessed vertical center seal slit */}
        <mesh position={[7.05, 0, 0.25]}>
          <boxGeometry args={[0.08, 32, 0.22]} />
          <meshStandardMaterial color="#e0b882" emissive="#e0b882" emissiveIntensity={2.1} toneMapped={false} />
        </mesh>
      </group>

      <group ref={rightGate} position={[7.1, 1.5, 1.1]}>
        <mesh>
          <boxGeometry args={[14.2, 34, 1.3]} />
          <meshStandardMaterial color="#090a0d" metalness={0.86} roughness={0.36} />
        </mesh>
        <mesh position={[-7.05, 0, 0.25]}>
          <boxGeometry args={[0.08, 32, 0.22]} />
          <meshStandardMaterial color="#e0b882" emissive="#e0b882" emissiveIntensity={2.1} toneMapped={false} />
        </mesh>
      </group>

      {/* Concentric metallic dimensional portal rings */}
      <mesh ref={outerRing} position={[0, 0.5, -1.6]}>
        <torusGeometry args={[10.8, 0.24, 18, 96]} />
        <meshStandardMaterial color="#9ea8b4" metalness={0.94} roughness={0.22} />
      </mesh>
      <mesh ref={innerRing} position={[0, 0.5, -2.6]}>
        <torusGeometry args={[8.4, 0.08, 12, 80]} />
        <meshStandardMaterial color="#e0b882" emissive="#e0b882" emissiveIntensity={1.6} toneMapped={false} />
      </mesh>

      {/* Subtle volumetric veil behind portal */}
      <mesh position={[0, 0.5, -3.5]}>
        <ringGeometry args={[0.2, 10.6, 64]} />
        <meshBasicMaterial
          color="#e0b882"
          transparent
          opacity={entered ? 0.02 : 0.06}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      <pointLight ref={coreLight} position={[0, 1.5, -3.2]} color="#e6bf8c" intensity={15} distance={48} decay={1.6} />

      {/* Distant corridor light fins */}
      {[12, 22, 32, 42].map((zOff, i) => (
        <group key={i} position={[0, -4.5, zOff]}>
          <mesh position={[-6.8, 2.2, 0]}>
            <boxGeometry args={[0.22, 5.4, 0.35]} />
            <meshStandardMaterial color="#1a1e26" metalness={0.9} roughness={0.25} />
          </mesh>
          <mesh position={[6.8, 2.2, 0]}>
            <boxGeometry args={[0.22, 5.4, 0.35]} />
            <meshStandardMaterial color="#1a1e26" metalness={0.9} roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Approaching atmospheric star-dust */}
      <points ref={dustRef} geometry={dustGeo}>
        <pointsMaterial
          map={glowTex}
          color="#e8dccb"
          size={0.22}
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
