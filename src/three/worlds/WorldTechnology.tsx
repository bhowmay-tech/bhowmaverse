import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { SKILLS, type SkillNode } from '../../data/universe';
import { WORLD_CENTERS } from '../cameraPath';
import { soundEngine } from '../../audio/soundEngine';

interface WorldTechnologyProps {
  selectedSkill: SkillNode | null;
  onSelectSkill: (skill: SkillNode | null) => void;
  isActiveWorld: boolean;
  isMobile: boolean;
}

function SkillArtifact({
  skill,
  index,
  total,
  isSelected,
  onSelect,
  showLabels,
  isMobile,
}: {
  skill: SkillNode;
  index: number;
  total: number;
  isSelected: boolean;
  onSelect: (s: SkillNode) => void;
  showLabels: boolean;
  isMobile: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Distribute nodes cleanly across two concentric counter-rotating orbital rings (8 inner, 8 outer)
  const isOuter = index >= 8;
  const ringCount = isOuter ? Math.max(1, total - 8) : Math.min(8, total);
  const ringIdx = isOuter ? index - 8 : index;
  const baseAngle = (ringIdx / ringCount) * Math.PI * 2 + (isOuter ? Math.PI / ringCount : 0);
  const radius = isMobile ? (isOuter ? 5.1 : 3.4) : (isOuter ? 8.6 : 5.6);
  const orbitSpeed = isOuter ? -0.062 : 0.088;
  const yOffset = (isOuter ? (isMobile ? 1.8 : 2.45) : (isMobile ? -0.25 : -0.35)) + Math.sin(ringIdx * 1.45) * (isMobile ? 0.85 : (isOuter ? 1.55 : 1.25));

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const angle = baseAngle + t * orbitSpeed;
    if (groupRef.current) {
      groupRef.current.position.set(
        Math.cos(angle) * radius,
        yOffset + Math.sin(t * 0.85 + index) * 0.24,
        Math.sin(angle) * radius
      );
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += dt * (hovered || isSelected ? 1.4 : 0.45);
      meshRef.current.rotation.x += dt * 0.22;
      const targetScale = hovered || isSelected ? 1.32 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          soundEngine.playTick(760, 0.055);
          onSelect(skill);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
          soundEngine.playTick(540, 0.025);
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {skill.shape === 'octahedron' && <octahedronGeometry args={[0.62, 0]} />}
        {skill.shape === 'torusKnot' && <torusKnotGeometry args={[0.42, 0.14, 72, 12]} />}
        {skill.shape === 'icosahedron' && <icosahedronGeometry args={[0.58, 0]} />}
        {skill.shape === 'dodecahedron' && <dodecahedronGeometry args={[0.56, 0]} />}
        {skill.shape === 'cylinder' && <cylinderGeometry args={[0.44, 0.44, 0.85, 8]} />}
        {skill.shape === 'box' && <boxGeometry args={[0.76, 0.76, 0.76]} />}
        {skill.shape === 'torus' && <torusGeometry args={[0.48, 0.16, 16, 36]} />}
        {skill.shape === 'cone' && <coneGeometry args={[0.52, 0.96, 6]} />}
        <meshPhysicalMaterial
          color={hovered || isSelected ? skill.accent : '#9ab0c7'}
          metalness={0.86}
          roughness={0.18}
          clearcoat={0.9}
          emissive={hovered || isSelected ? skill.accent : '#1e2e40'}
          emissiveIntensity={hovered || isSelected ? 0.65 : 0.18}
        />
      </mesh>

      {/* Thin orbital containment ring around each skill artifact */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.92, 0.012, 8, 48]} />
        <meshBasicMaterial
          color={hovered || isSelected ? skill.accent : '#6d8aa8'}
          transparent
          opacity={hovered || isSelected ? 0.85 : 0.35}
        />
      </mesh>

      {showLabels && !isMobile && (
        <Html position={[0, -1.18, 0]} center distanceFactor={16} zIndexRange={[10, 0]}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.playTick(760, 0.055);
              onSelect(skill);
            }}
            className={`skill-spatial-label ${isSelected ? 'is-selected' : ''}`}
          >
            <span className="mono">{skill.code}</span>
            <span>{skill.label}</span>
          </button>
        </Html>
      )}
    </group>
  );
}

/**
 * WORLD 03 — THE TECHNOLOGY REALM
 * Massive futuristic data architecture with towering glass server fins,
 * vertical rising data streams, computational core, and 8 interactive 3D skill nodes.
 */
export function WorldTechnology({ selectedSkill, onSelectSkill, isActiveWorld, isMobile }: WorldTechnologyProps) {
  const streamsRef = useRef<THREE.InstancedMesh>(null);
  const coreRef = useRef<THREE.Group>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const finPairs = useMemo(() => {
    const count = isMobile ? 10 : 16;
    const list: Array<{ angle: number; height: number; radius: number }> = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      // Keep the camera-facing front sector (+Z) wide open so nothing blocks the skill core
      if (Math.sin(angle) > 0.35 && Math.abs(Math.cos(angle)) < 0.85) continue;
      list.push({
        angle,
        height: 11 + (i % 4) * 3.5,
        radius: 14.5 + (i % 2) * 2.2,
      });
    }
    return list;
  }, [isMobile]);

  const streamData = useMemo(() => {
    const count = isMobile ? 48 : 96;
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 24,
      z: (Math.random() - 0.5) * 24,
      y: (Math.random() - 0.5) * 20,
      speed: 2.2 + Math.random() * 4.5,
      len: 0.7 + Math.random() * 1.9,
    }));
  }, [isMobile]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.22;
      coreRef.current.rotation.z = Math.sin(t * 0.35) * 0.14;
    }

    if (streamsRef.current) {
      streamData.forEach((s, i) => {
        s.y += s.speed * dt;
        if (s.y > 12) s.y = -10;
        dummy.position.set(s.x, s.y, s.z);
        dummy.scale.set(1, s.len, 1);
        dummy.updateMatrix();
        streamsRef.current!.setMatrixAt(i, dummy.matrix);
      });
      streamsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  const c = WORLD_CENTERS.technology;

  return (
    <group
      position={[c.x, c.y + (isMobile ? 1.85 : 0), c.z]}
      scale={isMobile ? 0.72 : 1}
    >
      {/* Central computational monolith lattice */}
      <group ref={coreRef}>
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial color="#8cb3d9" wireframe emissive="#4d79a6" emissiveIntensity={0.85} />
        </mesh>
        <mesh>
          <octahedronGeometry args={[1.05, 0]} />
          <meshPhysicalMaterial
            color="#0b1521"
            metalness={0.94}
            roughness={0.14}
            emissive="#8cb3d9"
            emissiveIntensity={0.55}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.8, 0.035, 12, 96]} />
          <meshStandardMaterial color="#b8c9dc" metalness={0.95} roughness={0.2} />
        </mesh>
        <mesh rotation={[0, Math.PI / 4, Math.PI / 2]}>
          <torusGeometry args={[3.4, 0.024, 12, 96]} />
          <meshStandardMaterial color="#e0b882" emissive="#e0b882" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* Eight orbiting interactive 3D skill artifacts (no progress bars!) */}
      {SKILLS.map((skill, idx) => (
        <SkillArtifact
          key={skill.id}
          skill={skill}
          index={idx}
          total={SKILLS.length}
          isSelected={selectedSkill?.id === skill.id}
          onSelect={(s) => onSelectSkill(selectedSkill?.id === s.id ? null : s)}
          showLabels={isActiveWorld}
          isMobile={isMobile}
        />
      ))}

      {/* Dark glass architectural server cathedral fins */}
      {finPairs.map((f, i) => (
        <group
          key={i}
          position={[Math.cos(f.angle) * f.radius, 0, Math.sin(f.angle) * f.radius]}
          rotation={[0, -f.angle, 0]}
        >
          <mesh>
            <boxGeometry args={[0.55, f.height, 2.8]} />
            <meshPhysicalMaterial
              color="#070d14"
              metalness={0.88}
              roughness={0.2}
              clearcoat={0.9}
            />
          </mesh>
          {/* Thin architectural telemetry seam */}
          <mesh position={[-0.29, 0, 0]}>
            <boxGeometry args={[0.03, f.height * 0.72, 0.06]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? '#e0b882' : '#7ba6cf'}
              emissive={i % 3 === 0 ? '#e0b882' : '#7ba6cf'}
              emissiveIntensity={1.5}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* Floor grid disc */}
      <mesh position={[0, -4.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.5, 16, 64]} />
        <meshStandardMaterial color="#070b11" metalness={0.9} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>
      {/* Dual concentric floor orbital rings matching inner & outer skill rings */}
      <mesh position={[0, -4.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[isMobile ? 3.38 : 5.58, isMobile ? 3.44 : 5.64, 96]} />
        <meshBasicMaterial color="#8cb3d9" transparent opacity={0.44} />
      </mesh>
      <mesh position={[0, -4.58, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[isMobile ? 5.08 : 8.58, isMobile ? 5.14 : 8.64, 112]} />
        <meshBasicMaterial color="#e0b882" transparent opacity={0.34} />
      </mesh>

      {/* Instanced rising data streams */}
      <instancedMesh ref={streamsRef} args={[undefined, undefined, streamData.length]}>
        <boxGeometry args={[0.032, 1.0, 0.032]} />
        <meshBasicMaterial color="#9fc2e3" transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} />
      </instancedMesh>

      <pointLight position={[0, 4, 6]} color="#9ec4e8" intensity={20} distance={34} decay={1.8} />
      <pointLight position={[-6, -2, -5]} color="#e0b882" intensity={10} distance={24} decay={2} />
    </group>
  );
}
