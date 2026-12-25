import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ProjectItem } from '../../data/universe';
import {
  FEATURED_ECOSYSTEM,
  MAJOR_PROJECTS,
  MINOR_PROJECTS,
  type EcosystemProject,
} from '../../data/projectsEcosystem';
import { WORLD_CENTERS } from '../cameraPath';
import { createEcosystemMonolithTexture } from '../textures';
import { soundEngine } from '../../audio/soundEngine';

interface WorldCreationProps {
  onSelectProject: (project: ProjectItem) => void;
  activeProjectId?: string;
  isMobile: boolean;
}

function ProjectMonolith({
  project,
  position,
  rotationY,
  baseScale = 1,
  isActive,
  onSelect,
}: {
  project: EcosystemProject;
  position: [number, number, number];
  rotationY: number;
  baseScale?: number;
  isActive: boolean;
  onSelect: (p: ProjectItem) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const isLive = Boolean(project.liveUrl || project.githubUrl);

  const tierTrim =
    project.tier === 'featured' ? '#f2f0eb' : project.tier === 'major' ? '#e0b882' : '#7ea8cf';

  const plateTex = useMemo(
    () =>
      createEcosystemMonolithTexture(
        project.code,
        project.title,
        project.category,
        project.tier,
        project.palette,
        isLive
      ),
    [project.code, project.title, project.category, project.tier, project.palette, isLive]
  );

  useEffect(() => {
    return () => {
      plateTex.dispose();
    };
  }, [plateTex]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const hoverLift = hovered || isActive ? 0.36 : 0;
    const bobAmp = project.tier === 'featured' ? 0.12 : project.tier === 'major' ? 0.08 : 0.05;
    const targetY = position[1] + Math.sin(t * 0.65 + position[0] * 0.55) * bobAmp + hoverLift;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.09);
    const s = (hovered || isActive ? 1.12 : 1) * baseScale;
    groupRef.current.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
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
      <mesh>
        <boxGeometry args={[3.9, 5.15, 0.34]} />
        <meshStandardMaterial color="#0c0e12" metalness={0.88} roughness={0.28} />
      </mesh>

      {/* Tier-colored chamfered edge trim */}
      {[
        [0, 2.6, 0.02, 4.04, 0.075, 0.4],
        [0, -2.6, 0.02, 4.04, 0.075, 0.4],
        [-1.98, 0, 0.02, 0.075, 5.26, 0.4],
        [1.98, 0, 0.02, 0.075, 5.26, 0.4],
      ].map(([x, y, z, w, h, d], i) => (
        <mesh key={i} position={[x, y, z]}>
          <boxGeometry args={[w, h, d]} />
          <meshStandardMaterial
            color={hovered || isActive ? '#ffffff' : tierTrim}
            metalness={0.92}
            roughness={0.22}
            emissive={hovered || isActive ? '#e0b882' : tierTrim}
            emissiveIntensity={hovered || isActive ? 0.95 : project.tier === 'featured' ? 0.38 : 0.2}
          />
        </mesh>
      ))}

      {/* Bespoke project plate */}
      <mesh position={[0, 0, 0.185]}>
        <planeGeometry args={[3.54, 4.74]} />
        <meshStandardMaterial
          map={plateTex}
          roughness={0.28}
          metalness={0.14}
          emissive="#ffffff"
          emissiveMap={plateTex}
          emissiveIntensity={hovered || isActive ? 0.65 : project.tier === 'featured' ? 0.38 : 0.28}
        />
      </mesh>
    </group>
  );
}

function buildArc(
  count: number,
  radius: number,
  y: number,
  zOffset: number,
  halfAngleRad: number,
  scale: number
): Array<{ pos: [number, number, number]; rotY: number; scale: number }> {
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
    const theta = t * halfAngleRad;
    return {
      pos: [Math.sin(theta) * radius, y, zOffset - Math.cos(theta) * radius] as [number, number, number],
      rotY: -theta * 0.85,
      scale,
    };
  });
}

function buildMobileRows(
  count: number,
  cols: number,
  spacingX: number,
  spacingY: number,
  topY: number,
  z: number,
  scale: number
): Array<{ pos: [number, number, number]; rotY: number; scale: number }> {
  return Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const rowCount = Math.min(cols, count - row * cols);
    const x = (col - (rowCount - 1) / 2) * spacingX;
    return {
      pos: [x, topY - row * spacingY, z] as [number, number, number],
      rotY: 0,
      scale,
    };
  });
}

/**
 * WORLD 04 — THE GRAND CREATION CHAMBER
 * Houses ALL 29 interactive 3D project monoliths inside a 3-tier amphitheater:
 *   • TOP TIER    — 4 Flagship Creations (platinum/gold crown arc)
 *   • MIDDLE TIER — 10 Major Projects (gold semicircle)
 *   • LOWER TIER  — 15 Minor Projects (steel-blue crescent)
 */
export function WorldCreation({ onSelectProject, activeProjectId, isMobile }: WorldCreationProps) {
  const c = WORLD_CENTERS.creation;

  const flagshipSlots = useMemo(
    () =>
      isMobile
        ? buildMobileRows(FEATURED_ECOSYSTEM.length, 4, 2.35, 3.0, 5.8, -6.5, 0.52)
        : buildArc(FEATURED_ECOSYSTEM.length, 15.5, 4.9, 5.6, 0.48, 0.96),
    [isMobile]
  );

  const majorSlots = useMemo(
    () =>
      isMobile
        ? buildMobileRows(MAJOR_PROJECTS.length, 5, 1.88, 2.55, 2.5, -5.8, 0.39)
        : buildArc(MAJOR_PROJECTS.length, 19.2, 0.25, 10.6, 0.78, 0.64),
    [isMobile]
  );

  const minorSlots = useMemo(
    () =>
      isMobile
        ? buildMobileRows(MINOR_PROJECTS.length, 5, 1.72, 2.25, -2.55, -5.0, 0.34)
        : buildArc(MINOR_PROJECTS.length, 21.8, -3.1, 14.2, 0.88, 0.46),
    [isMobile]
  );

  return (
    <group position={[c.x, c.y, c.z]}>
      {/* Massive curved obsidian gallery floor */}
      <mesh position={[0, -4.8, -3.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[29, 72]} />
        <meshStandardMaterial color="#08090d" metalness={0.8} roughness={0.26} />
      </mesh>

      {/* Tiered glowing amphitheater deck rings */}
      {[
        { r: 21.8, y: -4.45, z: 14.2, color: '#7ea8cf', half: 0.92 },
        { r: 19.2, y: -1.6, z: 10.6, color: '#e0b882', half: 0.82 },
        { r: 15.5, y: 2.1, z: 5.6, color: '#f2f0eb', half: 0.56 },
      ].map((arc, idx) => (
        <mesh
          key={idx}
          position={[0, arc.y, arc.z]}
          rotation={[Math.PI / 2, 0, Math.PI * 1.5 - arc.half]}
        >
          <torusGeometry args={[arc.r, 0.045, 8, 72, arc.half * 2]} />
          <meshStandardMaterial color={arc.color} emissive={arc.color} emissiveIntensity={1.1} toneMapped={false} />
        </mesh>
      ))}

      {/* Grand ceiling light halo arcs framing the 3-tier exhibition */}
      {[18.5, 24.5].map((r, i) => (
        <mesh key={i} position={[0, 10.2 - i * 0.65, -3.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r, 0.06, 12, 96, Math.PI]} />
          <meshStandardMaterial color="#e0b882" emissive="#e0b882" emissiveIntensity={1.25} toneMapped={false} />
        </mesh>
      ))}

      {/* Monumental curved gallery backdrop ribs */}
      {Array.from({ length: 15 }, (_, i) => {
        const angle = -Math.PI * 0.86 + (i / 14) * Math.PI * 0.72;
        const r = 24.2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, 3.2, Math.sin(angle) * r]}
            rotation={[0, -angle + Math.PI / 2, 0]}
          >
            <boxGeometry args={[1.05, 18.8, 1.4]} />
            <meshStandardMaterial color="#0c0e13" metalness={0.84} roughness={0.34} />
          </mesh>
        );
      })}

      {/* TIER 01 (TOP) — 4 FLAGSHIP MONOLITHS */}
      {FEATURED_ECOSYSTEM.map((project, idx) => (
        <ProjectMonolith
          key={project.id}
          project={project}
          position={flagshipSlots[idx].pos}
          rotationY={flagshipSlots[idx].rotY}
          baseScale={flagshipSlots[idx].scale}
          isActive={activeProjectId === project.id}
          onSelect={onSelectProject}
        />
      ))}

      {/* TIER 02 (MIDDLE) — 10 MAJOR PROJECT MONOLITHS */}
      {MAJOR_PROJECTS.map((project, idx) => (
        <ProjectMonolith
          key={project.id}
          project={project}
          position={majorSlots[idx].pos}
          rotationY={majorSlots[idx].rotY}
          baseScale={majorSlots[idx].scale}
          isActive={activeProjectId === project.id}
          onSelect={onSelectProject}
        />
      ))}

      {/* TIER 03 (LOWER / OUTER) — 15 MINOR PROJECT MONOLITHS */}
      {MINOR_PROJECTS.map((project, idx) => (
        <ProjectMonolith
          key={project.id}
          project={project}
          position={minorSlots[idx].pos}
          rotationY={minorSlots[idx].rotY}
          baseScale={minorSlots[idx].scale}
          isActive={activeProjectId === project.id}
          onSelect={onSelectProject}
        />
      ))}

      {/* Museum-grade lighting rig illuminating all 29 monoliths */}
      <pointLight position={[-12, 11, 5]} color="#f0d8b6" intensity={34} distance={48} decay={2} />
      <pointLight position={[12, 11, 5]} color="#c4d6e8" intensity={32} distance={48} decay={2} />
      <pointLight position={[0, 8, -4]} color="#e5c89e" intensity={26} distance={40} decay={2} />
      <pointLight position={[0, -1, 10]} color="#9dc4ea" intensity={18} distance={34} decay={2} />
    </group>
  );
}
