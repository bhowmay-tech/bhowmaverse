import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PROJECTS, type ProjectItem } from '../../data/universe';
import { WORLD_CENTERS } from '../cameraPath';
import { createProjectPlateTexture } from '../textures';
import { soundEngine } from '../../audio/soundEngine';

interface WorldCreationProps {
  onSelectProject: (project: ProjectItem) => void;
  activeProjectId?: string;
}

function ProjectMonolith({
  project,
  position,
  rotationY,
  isActive,
  onSelect,
}: {
  project: ProjectItem;
  position: [number, number, number];
  rotationY: number;
  isActive: boolean;
  onSelect: (p: ProjectItem) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const plateTex = useMemo(
    () => createProjectPlateTexture(project.plateStyle, project.title, project.code),
    [project.plateStyle, project.title, project.code]
  );

  useEffect(() => {
    return () => {
      plateTex.dispose();
    };
  }, [plateTex]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const hoverLift = hovered || isActive ? 0.42 : 0;
    const targetY = position[1] + Math.sin(t * 0.7 + position[0]) * 0.14 + hoverLift;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.08);
    const s = hovered || isActive ? 1.055 : 1;
    groupRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.1);
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0, rotationY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        soundEngine.playTick(720, 0.06);
        onSelect(project);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
        soundEngine.playTick(500, 0.025);
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Obsidian architectural monolith frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.9, 5.15, 0.34]} />
        <meshStandardMaterial color="#0c0e12" metalness={0.88} roughness={0.28} />
      </mesh>

      {/* Brushed silver chamfered edge trim */}
      {[
        [0, 2.6, 0.02, 4.02, 0.06, 0.4],
        [0, -2.6, 0.02, 4.02, 0.06, 0.4],
        [-1.98, 0, 0.02, 0.06, 5.26, 0.4],
        [1.98, 0, 0.02, 0.06, 5.26, 0.4],
      ].map(([x, y, z, w, h, d], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial
            color={hovered || isActive ? '#e0b882' : '#9ca6b0'}
            metalness={0.94}
            roughness={0.22}
            emissive={hovered || isActive ? '#e0b882' : '#000000'}
            emissiveIntensity={hovered || isActive ? 0.55 : 0}
          />
        </mesh>
      ))}

      {/* Bespoke high-DPI gallery art plate */}
      <mesh position={[0, 0, 0.185]}>
        <planeGeometry args={[3.52, 4.72]} />
        <meshStandardMaterial
          map={plateTex}
          roughness={0.26}
          metalness={0.18}
          emissive="#ffffff"
          emissiveMap={plateTex}
          emissiveIntensity={hovered || isActive ? 0.52 : 0.28}
        />
      </mesh>

      {/* Subtle architectural plinth directly underneath */}
      <mesh position={[0, -3.55, 0]}>
        <boxGeometry args={[2.9, 0.16, 1.2]} />
        <meshStandardMaterial color="#14171e" metalness={0.85} roughness={0.3} />
      </mesh>
    </group>
  );
}

/**
 * WORLD 04 — THE CREATION CHAMBER
 * Monumental curved architectural gallery showcasing interactive floating
 * project monoliths for DERMA SAFE, ORIGINATE 3.0, DREAM2REALITY AI, and upcoming works.
 */
export function WorldCreation({ onSelectProject, activeProjectId }: WorldCreationProps) {
  const c = WORLD_CENTERS.creation;

  const placements: Array<{ pos: [number, number, number]; rotY: number }> = [
    { pos: [-7.2, 0.8, -5.8], rotY: 0.48 },
    { pos: [-2.4, 1.15, -8.8], rotY: 0.16 },
    { pos: [2.6, 1.15, -8.8], rotY: -0.16 },
    { pos: [7.4, 0.8, -5.8], rotY: -0.48 },
  ];

  return (
    <group position={[c.x, c.y, c.z]}>
      {/* Grand curved dark stone gallery floor */}
      <mesh position={[0, -3.0, -3.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial color="#090a0d" metalness={0.78} roughness={0.26} />
      </mesh>

      {/* Recessed ceiling light arcs framing the exhibition */}
      {[12, 16].map((r, i) => (
        <mesh key={i} position={[0, 6.4 - i * 0.4, -3.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r, 0.045, 10, 80, Math.PI]} />
          <meshStandardMaterial color="#e0b882" emissive="#e0b882" emissiveIntensity={1.1} toneMapped={false} />
        </mesh>
      ))}

      {/* Monumental curved gallery backdrop ribs */}
      {Array.from({ length: 11 }, (_, i) => {
        const angle = -Math.PI * 0.82 + (i / 10) * Math.PI * 0.64;
        const r = 14.5;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, 2.2, Math.sin(angle) * r]}
            rotation={[0, -angle + Math.PI / 2, 0]}
          >
            <boxGeometry args={[0.85, 12.5, 1.2]} />
            <meshStandardMaterial color="#0d0f14" metalness={0.84} roughness={0.34} />
          </mesh>
        );
      })}

      {/* Floating interactive project monoliths */}
      {PROJECTS.map((project, idx) => (
        <ProjectMonolith
          key={project.id}
          project={project}
          position={placements[idx].pos}
          rotationY={placements[idx].rotY}
          isActive={activeProjectId === project.id}
          onSelect={onSelectProject}
        />
      ))}

      {/* Museum-grade lighting rig */}
      <pointLight position={[-6, 6, 2]} color="#f0d8b6" intensity={18} distance={28} decay={2} />
      <pointLight position={[6, 6, 2]} color="#c4d6e8" intensity={16} distance={28} decay={2} />
      <pointLight position={[0, 5, -5]} color="#e5c89e" intensity={12} distance={22} decay={2} />
    </group>
  );
}
