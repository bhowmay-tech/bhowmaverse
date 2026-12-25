import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { WORLDS, type DefenderFinish, type ProjectItem, type SkillNode } from '../data/universe';
import { cameraLookCurve, cameraPositionCurve, getTargetFov } from './cameraPath';
import { createSoftGlowTexture } from './textures';
import { IntroGateway } from './worlds/IntroGateway';
import { WorldOrigin } from './worlds/WorldOrigin';
import { WorldThinking } from './worlds/WorldThinking';
import { WorldTechnology } from './worlds/WorldTechnology';
import { WorldCreation } from './worlds/WorldCreation';
import { WorldNext } from './worlds/WorldNext';

interface UniverseSceneProps {
  targetProgressRef: React.MutableRefObject<number>;
  currentProgressRef: React.MutableRefObject<number>;
  entered: boolean;
  isMobile: boolean;
  activeWorldIndex: number;
  selectedSkill: SkillNode | null;
  onSelectSkill: (skill: SkillNode | null) => void;
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem) => void;
  defenderFinish: DefenderFinish;
  headlightsOn: boolean;
  onProgressSample: (t: number, worldIdx: number) => void;
}

/** Connecting spine of glowing distant particles guiding travel between dimensions */
function CosmicStarfield({ isMobile }: { isMobile: boolean }) {
  const glowTex = useMemo(() => createSoftGlowTexture(), []);
  const starsGeo = useMemo(() => {
    const count = isMobile ? 750 : 1900;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 260;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 140;
      pos[i * 3 + 2] = Math.random() * -460 + 95;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [isMobile]);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.025) * 0.015;
    }
  });

  return (
    <points ref={ref} geometry={starsGeo}>
      <pointsMaterial
        map={glowTex}
        color="#d7dee8"
        size={0.45}
        transparent
        opacity={0.48}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/** Subtle architectural waypoints tracing the continuous dimensional path */
function JourneyTrail() {
  const points = useMemo(() => {
    const samples = 110;
    return Array.from({ length: samples }, (_, i) => {
      const t = i / (samples - 1);
      const p = cameraPositionCurve.getPointAt(t);
      return new THREE.Vector3(p.x, p.y - 2.6, p.z);
    });
  }, []);

  const lineGeo = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  const lineObj = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({
      color: '#e0b882',
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    return new THREE.Line(lineGeo, mat);
  }, [lineGeo]);

  return <primitive object={lineObj} />;
}

export function UniverseScene({
  targetProgressRef,
  currentProgressRef,
  entered,
  isMobile,
  activeWorldIndex,
  selectedSkill,
  onSelectSkill,
  selectedProject,
  onSelectProject,
  defenderFinish,
  headlightsOn,
  onProgressSample,
}: UniverseSceneProps) {
  const { camera, pointer } = useThree();
  const fogRef = useRef<THREE.FogExp2>(null);
  const bgRef = useRef<THREE.Color>(null);
  const lastUiReport = useRef(0);
  const smoothLookAt = useRef(new THREE.Vector3(0, 2.2, 18));
  const smoothPos = useRef(new THREE.Vector3(0, 2.4, 58));
  const prevT = useRef(0);

  const tmpFogColor = useMemo(() => new THREE.Color('#050608'), []);
  const targetFogColor = useMemo(() => new THREE.Color('#050608'), []);
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);

    // Damped continuous spline progress (slower, silkier cinematic glide)
    const targetT = entered ? targetProgressRef.current : 0.0;
    const prev = currentProgressRef.current;
    const nextT = THREE.MathUtils.damp(prev, targetT, entered ? 2.4 : 1.6, dt);
    currentProgressRef.current = THREE.MathUtils.clamp(nextT, 0, 1);

    const velocity = (currentProgressRef.current - prevT.current) / Math.max(dt, 0.001);
    prevT.current = currentProgressRef.current;

    const t = currentProgressRef.current;
    cameraPositionCurve.getPoint(t, desiredPos);
    cameraLookCurve.getPoint(t, desiredLook);

    // Subtle spatial breathing & pointer parallax (desktop)
    const clock = state.clock.elapsedTime;
    const pFactor = isMobile ? 0.25 : 0.85;
    desiredPos.x += pointer.x * pFactor + Math.sin(clock * 0.42) * 0.14;
    desiredPos.y += pointer.y * (pFactor * 0.55) + Math.cos(clock * 0.36) * 0.1;

    if (!entered) {
      // Gentle suspenseful intro hover outside the monolith gateway
      desiredPos.z += Math.sin(clock * 0.32) * 0.8;
    }

    smoothPos.current.lerp(desiredPos, 1 - Math.exp(-dt * 3.6));
    smoothLookAt.current.lerp(desiredLook, 1 - Math.exp(-dt * 3.6));

    camera.position.copy(smoothPos.current);
    camera.lookAt(smoothLookAt.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      const targetFov = getTargetFov(t, velocity, isMobile);
      camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 2.0, dt);
      camera.updateProjectionMatrix();
    }

    // Identify active world & morph atmosphere smoothly
    let wIdx = 0;
    for (let i = 0; i < WORLDS.length; i++) {
      if (t >= WORLDS[i].start && t <= WORLDS[i].end) {
        wIdx = i;
        break;
      }
    }
    const world = WORLDS[wIdx];
    targetFogColor.set(world.fogColor);
    tmpFogColor.lerp(targetFogColor, 1 - Math.exp(-dt * 2.4));

    if (fogRef.current) {
      fogRef.current.color.copy(tmpFogColor);
      fogRef.current.density = THREE.MathUtils.damp(fogRef.current.density, world.fogDensity, 2.2, dt);
    }
    if (bgRef.current) {
      bgRef.current.copy(tmpFogColor);
    }

    // Throttle React HUD state updates cleanly
    if (clock - lastUiReport.current > 0.08) {
      lastUiReport.current = clock;
      onProgressSample(t, wIdx);
    }
  });

  return (
    <>
      <color ref={bgRef} attach="background" args={['#050608']} />
      <fogExp2 ref={fogRef} attach="fog" args={['#050608', 0.0085]} />

      {/* Crisp minimal base illumination + sculpted studio environment reflections */}
      <ambientLight intensity={0.22} color="#c8d2e0" />
      <directionalLight position={[12, 24, 18]} intensity={0.75} color="#fff2de" castShadow={!isMobile} />
      <Environment resolution={isMobile ? 128 : 256} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 10, 4]} rotation={[Math.PI / 2, 0, 0]} scale={[20, 6, 1]} color="#fff5e6" />
        <Lightformer form="rect" intensity={1.8} position={[-12, 4, -4]} rotation={[0, Math.PI / 2, 0]} scale={[14, 4, 1]} color="#9cbde0" />
        <Lightformer form="rect" intensity={1.5} position={[12, 3, 6]} rotation={[0, -Math.PI / 2, 0]} scale={[12, 4, 1]} color="#e6c8a0" />
        <Lightformer form="ring" intensity={1.2} position={[0, 6, -12]} scale={8} color="#d4dce6" />
      </Environment>

      <CosmicStarfield isMobile={isMobile} />
      <JourneyTrail />

      {/* Dimensional Gateway & All 5 Worlds */}
      <IntroGateway entered={entered} progressRef={currentProgressRef} isMobile={isMobile} />
      <WorldOrigin
        isMobile={isMobile}
        defenderFinish={defenderFinish}
        headlightsOn={headlightsOn}
        progressRef={currentProgressRef}
      />
      <WorldThinking isMobile={isMobile} />
      <WorldTechnology
        selectedSkill={selectedSkill}
        onSelectSkill={onSelectSkill}
        isActiveWorld={activeWorldIndex === 2}
        isMobile={isMobile}
      />
      <WorldCreation
        onSelectProject={onSelectProject}
        activeProjectId={selectedProject?.id}
        isMobile={isMobile}
      />
      <WorldNext isMobile={isMobile} />

      {/* Subtle cinematic post-processing */}
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={1.08} intensity={isMobile ? 0.32 : 0.42} radius={0.62} />
        <Vignette eskil={false} offset={0.28} darkness={0.58} />
      </EffectComposer>
    </>
  );
}
