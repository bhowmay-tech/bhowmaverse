import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { DefenderFinish } from '../../data/universe';
import {
  createChequerPlateTexture,
  createDefender110BadgeTexture,
  createDefenderBadgeTexture,
  createGrilleMeshTexture,
  createLandRoverBadgeTexture,
  createLicensePlateTexture,
  createSoftGlowTexture,
  createTireTreadTexture,
} from '../textures';

interface DefenderProps {
  finish: DefenderFinish;
  headlightsOn: boolean;
}

/** Authentic 22" Defender 110 wheel assembly: chunky treaded all-terrain tire, 5 twin machined spokes, drilled rotor & anodized caliper */
function DefenderWheel({
  position,
  isLeft,
  treadTex,
}: {
  position: [number, number, number];
  isLeft: boolean;
  treadTex: THREE.CanvasTexture;
}) {
  const sideSign = isLeft ? -1 : 1;
  return (
    <group position={position}>
      {/* Chunky open-ended all-terrain tire tread barrel (NEVER covers the alloy spokes!) */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.455, 0.455, 0.34, 48, 1, true]} />
        <meshStandardMaterial
          color="#17191c"
          roughness={0.86}
          metalness={0.04}
          bumpMap={treadTex}
          bumpScale={0.032}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Sculpted rubber tire sidewalls framing the open alloy wheel cavity */}
      {[-0.145, 0.145].map((dx, i) => (
        <mesh key={i} position={[dx, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.378, 0.078, 14, 44]} />
          <meshStandardMaterial color="#1a1d22" roughness={0.84} metalness={0.05} />
        </mesh>
      ))}
      {/* Deep gloss-black inner rim barrel */}
      <mesh position={[sideSign * -0.02, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.305, 0.305, 0.24, 36, 1, true]} />
        <meshStandardMaterial color="#14171d" metalness={0.9} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>
      {/* Bright inner rim backing disc behind the brake rotor */}
      <mesh position={[sideSign * -0.08, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.305, 36]} />
        <meshStandardMaterial color="#0b0d11" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      {/* Bright diamond-turned outer lip ring (clearly visible outside the tire cavity) */}
      <mesh position={[sideSign * 0.168, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.305, 0.022, 14, 44]} />
        <meshStandardMaterial color="#dce3ec" metalness={0.96} roughness={0.14} />
      </mesh>
      {/* 5 twin machined Defender Style-5098 spokes pushed proudly outward */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <group key={i} rotation={[a, 0, 0]}>
            {[-0.036, 0.036].map((dz, j) => (
              <group key={j} position={[0, 0, dz]}>
                <mesh position={[sideSign * 0.15, 0.168, 0]} rotation={[0, 0, sideSign * -0.08]}>
                  <boxGeometry args={[0.038, 0.268, 0.038]} />
                  <meshStandardMaterial color="#38404b" metalness={0.94} roughness={0.2} />
                </mesh>
                <mesh position={[sideSign * 0.172, 0.17, 0]} rotation={[0, 0, sideSign * -0.08]}>
                  <boxGeometry args={[0.014, 0.242, 0.02]} />
                  <meshStandardMaterial color="#e6ecf2" metalness={0.98} roughness={0.1} />
                </mesh>
              </group>
            ))}
          </group>
        );
      })}
      {/* Machined center hub cap */}
      <mesh position={[sideSign * 0.162, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.082, 0.092, 0.048, 28]} />
        <meshStandardMaterial color="#232830" metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[sideSign * 0.188, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.048, 0.048, 0.01, 24]} />
        <meshStandardMaterial color="#d8e0e8" metalness={0.96} roughness={0.14} />
      </mesh>
      {/* 5 bright chrome lug nuts */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 + 0.31;
        return (
          <mesh
            key={i}
            position={[sideSign * 0.176, Math.sin(a) * 0.112, Math.cos(a) * 0.112]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.012, 0.012, 0.024, 10]} />
            <meshStandardMaterial color="#e6ecf2" metalness={0.96} roughness={0.14} />
          </mesh>
        );
      })}
      {/* Ventilated steel brake rotor & bold visible red performance caliper */}
      <mesh position={[sideSign * 0.06, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.235, 0.235, 0.026, 32]} />
        <meshStandardMaterial color="#a4acb6" metalness={0.94} roughness={0.28} />
      </mesh>
      <mesh position={[sideSign * 0.095, 0.08, -0.175]}>
        <boxGeometry args={[0.08, 0.165, 0.095]} />
        <meshStandardMaterial color="#c93026" metalness={0.62} roughness={0.26} />
      </mesh>
    </group>
  );
}

/**
 * High-detail original Land Rover Defender 110 (L663)
 * Features authentic "DEFENDER" bonnet lettering, Land Rover oval badge,
 * louvered grille, red recovery tow hooks, Matrix half-halo LED headlamps,
 * tinted panoramic reflective glass, A/B/C/D pillars, door seams, "110" vents,
 * chequer-plate wing pads, heavy-duty side steps, expedition roof rack with
 * front LED light bar, raised air-intake snorkel, gear carrier, rear ladder,
 * spare wheel cover ring, and glare-free BHOWMA plates.
 * Oriented facing +Z, resting naturally on y = 0.
 */
export function LandRoverDefender({ finish, headlightsOn }: DefenderProps) {
  const groupRef = useRef<THREE.Group>(null);
  const treadTex = useMemo(() => createTireTreadTexture(), []);
  const plateTex = useMemo(() => createLicensePlateTexture('BHOWMA'), []);
  const badgeTex = useMemo(() => createDefenderBadgeTexture(), []);
  const grilleTex = useMemo(() => createGrilleMeshTexture(), []);
  const lrOvalTex = useMemo(() => createLandRoverBadgeTexture(), []);
  const chequerTex = useMemo(() => createChequerPlateTexture(), []);
  const vent110Tex = useMemo(() => createDefender110BadgeTexture(), []);
  const glowTex = useMemo(() => createSoftGlowTexture(), []);

  // Sculpted lower body shell with crisp chamfered L663 proportions
  const lowerBodyGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-2.24, 0.48);
    s.lineTo(-2.28, 1.0);
    s.quadraticCurveTo(-2.28, 1.13, -2.14, 1.16);
    s.lineTo(0.96, 1.17);
    s.lineTo(2.14, 1.13);
    s.quadraticCurveTo(2.33, 1.1, 2.34, 0.94);
    s.lineTo(2.33, 0.51);
    s.quadraticCurveTo(2.3, 0.41, 2.1, 0.41);
    s.lineTo(-2.08, 0.41);
    s.quadraticCurveTo(-2.22, 0.41, -2.24, 0.48);

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 1.84,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.068,
      bevelThickness: 0.075,
    });
    geo.rotateY(-Math.PI / 2);
    geo.translate(0.92, 0, 0);
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Sculpted floating-roof upper greenhouse silhouette
  const cabinGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-2.16, 1.14);
    s.lineTo(-2.06, 1.9);
    s.quadraticCurveTo(-2.01, 2.01, -1.84, 2.02);
    s.lineTo(0.45, 2.02);
    s.quadraticCurveTo(0.62, 2.02, 0.72, 1.9);
    s.lineTo(1.13, 1.14);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 1.68,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.06,
    });
    geo.rotateY(-Math.PI / 2);
    geo.translate(0.84, 0, 0);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      treadTex.dispose();
      plateTex.dispose();
      badgeTex.dispose();
      grilleTex.dispose();
      lrOvalTex.dispose();
      chequerTex.dispose();
      vent110Tex.dispose();
      glowTex.dispose();
      lowerBodyGeo.dispose();
      cabinGeo.dispose();
    };
  }, [
    treadTex,
    plateTex,
    badgeTex,
    grilleTex,
    lrOvalTex,
    chequerTex,
    vent110Tex,
    glowTex,
    lowerBodyGeo,
    cabinGeo,
  ]);

  // Subtle living air-suspension idle breath
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.004;
    }
  });

  const paintMat = (
    <meshPhysicalMaterial
      color={finish.color}
      metalness={finish.metalness}
      roughness={finish.roughness}
      clearcoat={finish.clearcoat}
      clearcoatRoughness={0.07}
      envMapIntensity={2.1}
    />
  );

  const trimMat = <meshStandardMaterial color="#181b20" roughness={0.58} metalness={0.22} />;
  const glossBlackMat = (
    <meshPhysicalMaterial
      color="#0c0e12"
      roughness={0.12}
      metalness={0.78}
      clearcoat={1}
      envMapIntensity={1.9}
    />
  );
  const skidSilverMat = <meshStandardMaterial color="#9da6b0" metalness={0.86} roughness={0.28} />;
  const glassMat = (
    <meshPhysicalMaterial
      color="#15202b"
      metalness={0.88}
      roughness={0.05}
      clearcoat={1}
      clearcoatRoughness={0.04}
      envMapIntensity={2.4}
    />
  );

  return (
    <group ref={groupRef}>
      {/* Undercarriage chassis tray */}
      <mesh position={[0, 0.39, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.7, 0.14, 4.22]} />
        <meshStandardMaterial color="#101216" roughness={0.78} metalness={0.3} />
      </mesh>

      {/* Main lower body shell */}
      <mesh geometry={lowerBodyGeo} castShadow receiveShadow>
        {paintMat}
      </mesh>

      {/* Upper cabin greenhouse shell */}
      <mesh geometry={cabinGeo} castShadow receiveShadow>
        {paintMat}
      </mesh>

      {/* Contrast gloss-black roof cap (authentic L663 two-tone look) */}
      <mesh position={[0, 2.05, -0.78]} castShadow>
        <boxGeometry args={[1.74, 0.08, 2.48]} />
        {glossBlackMat}
      </mesh>

      {/* Raised sculpted clamshell bonnet power-bulge */}
      <mesh position={[0, 1.195, 1.56]} castShadow receiveShadow>
        <boxGeometry args={[1.42, 0.09, 1.18]} />
        {paintMat}
      </mesh>

      {/* Authentic "D E F E N D E R" spaced lettering across the front clamshell hood (tilted forward for eye-level readability) */}
      <mesh position={[0, 1.256, 2.13]} rotation={[-Math.PI / 2 + 0.14, 0, 0]}>
        <planeGeometry args={[1.48, 0.24]} />
        <meshStandardMaterial
          map={badgeTex}
          transparent
          roughness={0.28}
          metalness={0.7}
          depthWrite={false}
        />
      </mesh>

      {/* Iconic Defender diamond chequer-plate wing-top pads */}
      {[-0.81, 0.81].map((x, i) => (
        <mesh key={i} position={[x, 1.195, 1.66]}>
          <boxGeometry args={[0.27, 0.036, 0.72]} />
          <meshStandardMaterial
            color="#1b1e23"
            roughness={0.55}
            metalness={0.48}
            bumpMap={chequerTex}
            bumpScale={0.018}
          />
        </mesh>
      ))}

      {/* Side lower cladding, heavy-duty running boards, door seams, "110" vents & handles */}
      {[-0.985, 0.985].map((x, i) => {
        const s = Math.sign(x);
        return (
          <group key={i}>
            {/* Protective lower side cladding */}
            <mesh position={[x, 0.51, -0.02]}>
              <boxGeometry args={[0.09, 0.25, 2.18]} />
              {trimMat}
            </mesh>
            {/* Heavy-duty tubular side step / running board */}
            <mesh position={[x + s * 0.09, 0.36, -0.02]}>
              <boxGeometry args={[0.14, 0.055, 2.02]} />
              {glossBlackMat}
            </mesh>
            <mesh position={[x + s * 0.125, 0.388, -0.02]}>
              <boxGeometry args={[0.06, 0.012, 1.9]} />
              <meshStandardMaterial color="#8f97a2" metalness={0.85} roughness={0.35} />
            </mesh>
            {/* Crisp horizontal character crease accent strip */}
            <mesh position={[x + s * 0.026, 0.71, -0.02]}>
              <boxGeometry args={[0.02, 0.026, 2.04]} />
              <meshStandardMaterial color="#6e7680" metalness={0.88} roughness={0.28} />
            </mesh>
            {/* Signature crisp door shut-line seams */}
            {[0.88, -0.18, -1.2].map((z, k) => (
              <mesh key={k} position={[x + s * 0.018, 0.84, z]}>
                <boxGeometry args={[0.012, 0.64, 0.016]} />
                <meshBasicMaterial color="#090b0e" />
              </mesh>
            ))}
            {/* Authentic "110" fender side gill badge lifted cleanly clear of wider V8/OCTA arch flare */}
            <mesh position={[x + s * 0.036, 1.08, 0.86]} rotation={[0, (s * Math.PI) / 2, 0]}>
              <planeGeometry args={[0.42, 0.21]} />
              <meshStandardMaterial map={vent110Tex} roughness={0.38} metalness={0.3} />
            </mesh>
            {/* Flush gloss-black door handles */}
            {[0.12, -0.82].map((z, j) => (
              <mesh key={j} position={[x + s * 0.022, 1.04, z]}>
                <boxGeometry args={[0.032, 0.052, 0.21]} />
                {glossBlackMat}
              </mesh>
            ))}
            {/* Lower wheel-arch mudflaps */}
            {[1.0, -2.02].map((z, m) => (
              <mesh key={m} position={[x - s * 0.06, 0.34, z]}>
                <boxGeometry args={[0.24, 0.28, 0.032]} />
                <meshStandardMaterial color="#121417" roughness={0.92} />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* Chunky muscular flared V8/OCTA wheel arches with gloss-black eyebrow accents */}
      {[
        [-0.99, 0.54, 1.5],
        [0.99, 0.54, 1.5],
        [-0.99, 0.54, -1.52],
        [0.99, 0.54, -1.52],
      ].map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.515, 0.088, 16, 38, Math.PI * 1.14]} />
            {trimMat}
          </mesh>
          <mesh position={[Math.sign(x) * 0.04, 0.04, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.545, 0.022, 10, 36, Math.PI * 0.92]} />
            {glossBlackMat}
          </mesh>
          {/* Deep matte wheel well liner */}
          <mesh position={[-Math.sign(x) * 0.13, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.5, 0.5, 0.28, 28]} />
            <meshStandardMaterial color="#090a0d" roughness={0.96} />
          </mesh>
        </group>
      ))}

      {/* Tinted panoramic reflective greenhouse glass — pushed cleanly OUTSIDE cabin bevels! */}
      {/* Front windshield (flush outside the sloped cabin front face at z ~ 1.005) */}
      <mesh position={[0, 1.56, 1.015]} rotation={[-0.495, 0, 0]}>
        <planeGeometry args={[1.64, 0.86]} />
        {glassMat}
      </mesh>
      {/* Rear tailgate glass (flush outside rear bevel face) */}
      <mesh position={[0, 1.58, -2.23]} rotation={[0.12, Math.PI, 0]}>
        <planeGeometry args={[1.6, 0.72]} />
        {glassMat}
      </mesh>
      {/* Side glass strips, A/B/D pillars, signature floating body-color square panel & alpine skylights */}
      {[-0.908, 0.908].map((x, i) => {
        const s = Math.sign(x);
        return (
          <group key={i}>
            <mesh position={[x, 1.58, -0.62]} rotation={[0, (s * Math.PI) / 2, 0]}>
              <planeGeometry args={[2.86, 0.67]} />
              {glassMat}
            </mesh>
            {/* Gloss-black window divider pillars (B & D) */}
            {[-0.18, -1.78].map((z, p) => (
              <mesh key={p} position={[x + s * 0.012, 1.58, z]}>
                <boxGeometry args={[0.022, 0.69, 0.095]} />
                {glossBlackMat}
              </mesh>
            ))}
            {/* Iconic Defender body-colored square C-pillar signature panel */}
            <mesh position={[x + s * 0.022, 1.58, -1.24]}>
              <boxGeometry args={[0.044, 0.59, 0.56]} />
              {paintMat}
            </mesh>
            {/* Crisp silver beltline window-sill trim */}
            <mesh position={[x + s * 0.018, 1.24, -0.6]}>
              <boxGeometry args={[0.026, 0.026, 2.92]} />
              {skidSilverMat}
            </mesh>
            {/* Roof alpine side skylight windows */}
            <mesh position={[x * 0.9, 2.095, -1.16]} rotation={[0, 0, -s * 0.35]}>
              <boxGeometry args={[0.25, 0.032, 0.92]} />
              {glassMat}
            </mesh>
          </group>
        );
      })}

      {/* Raised Expedition Air Intake Snorkel (iconic Defender left A-pillar silhouette) */}
      <group position={[-0.955, 1.44, 0.88]}>
        <mesh position={[0, 0.14, 0.08]} rotation={[-0.36, 0, 0]}>
          <boxGeometry args={[0.095, 0.78, 0.11]} />
          {glossBlackMat}
        </mesh>
        <mesh position={[0, 0.56, -0.05]}>
          <boxGeometry args={[0.12, 0.12, 0.16]} />
          {glossBlackMat}
        </mesh>
        <mesh position={[0, -0.26, 0.24]}>
          <boxGeometry args={[0.095, 0.2, 0.26]} />
          {trimMat}
        </mesh>
      </group>

      {/* Sculpted twin-tone wing mirrors */}
      {[-1.12, 1.12].map((x, i) => (
        <group key={i} position={[x, 1.29, 0.64]}>
          <mesh>
            <boxGeometry args={[0.28, 0.175, 0.19]} />
            {glossBlackMat}
          </mesh>
          <mesh position={[-Math.sign(x) * 0.17, -0.05, 0]} rotation={[0, 0, Math.sign(x) * 0.25]}>
            <boxGeometry args={[0.17, 0.06, 0.075]} />
            {trimMat}
          </mesh>
          <mesh position={[0, 0, 0.098]}>
            <boxGeometry args={[0.17, 0.02, 0.01]} />
            <meshStandardMaterial
              color="#fff5e0"
              emissive="#ffe2b0"
              emissiveIntensity={headlightsOn ? 1.5 : 0.15}
            />
          </mesh>
        </group>
      ))}

      {/* Subtle visible interior cockpit (dash, seats, steering hint) */}
      <mesh position={[0, 1.26, 0.56]}>
        <boxGeometry args={[1.44, 0.26, 0.44]} />
        <meshStandardMaterial color="#1d2026" roughness={0.82} />
      </mesh>
      {[-0.44, 0.44].map((x, i) => (
        <mesh key={i} position={[x, 1.5, -0.05]}>
          <boxGeometry args={[0.4, 0.52, 0.16]} />
          <meshStandardMaterial color="#23272f" roughness={0.85} />
        </mesh>
      ))}

      {/* Full Expedition Roof Rack + Front Off-Road LED Light Bar */}
      {[-0.73, 0.73].map((x, i) => (
        <group key={i}>
          <mesh position={[x, 2.14, -0.68]}>
            <boxGeometry args={[0.068, 0.055, 2.58]} />
            {trimMat}
          </mesh>
          {[-1.72, -0.7, 0.38].map((z, j) => (
            <mesh key={j} position={[x, 2.09, z]}>
              <boxGeometry args={[0.055, 0.09, 0.13]} />
              {trimMat}
            </mesh>
          ))}
        </group>
      ))}
      {[-1.74, -1.2, -0.66, -0.12, 0.42].map((z, i) => (
        <mesh key={i} position={[0, 2.155, z]}>
          <boxGeometry args={[1.44, 0.028, 0.078]} />
          {trimMat}
        </mesh>
      ))}
      {/* Subtle front roof expedition LED light bar + flagship dual rally spot pods */}
      <group position={[0, 2.135, 0.58]}>
        <mesh>
          <boxGeometry args={[1.28, 0.06, 0.085]} />
          {glossBlackMat}
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <boxGeometry args={[1.18, 0.026, 0.01]} />
          <meshStandardMaterial
            color="#fff8ea"
            emissive="#ffebd0"
            emissiveIntensity={headlightsOn ? 1.85 : 0.12}
            toneMapped={false}
          />
        </mesh>
        {/* High-end outer roof rally pods */}
        {[-0.78, 0.78].map((x, i) => (
          <group key={i} position={[x, 0.02, -0.02]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.065, 0.075, 0.09, 20]} />
              {glossBlackMat}
            </mesh>
            <mesh position={[0, 0, 0.048]}>
              <circleGeometry args={[0.05, 20]} />
              <meshStandardMaterial
                color="#fff6e2"
                emissive="#ffe3ad"
                emissiveIntensity={headlightsOn ? 2.1 : 0.15}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Deployable side gear carrier box (right side iconic accessory with latch detail) */}
      <group position={[0.985, 1.49, -1.18]}>
        <mesh castShadow>
          <boxGeometry args={[0.2, 0.52, 0.62]} />
          {glossBlackMat}
        </mesh>
        <mesh position={[0.104, 0, 0]}>
          <boxGeometry args={[0.022, 0.41, 0.5]} />
          <meshStandardMaterial color="#2f353f" metalness={0.62} roughness={0.32} />
        </mesh>
        {/* Chrome latch clasp */}
        <mesh position={[0.116, -0.05, 0.16]}>
          <boxGeometry args={[0.018, 0.06, 0.04]} />
          {skidSilverMat}
        </mesh>
      </group>

      {/* Deployable rear roof ladder silhouette (left side) */}
      <group position={[-0.98, 1.56, -1.32]}>
        {[-0.14, 0.14].map((dz, i) => (
          <mesh key={i} position={[0, 0, dz]}>
            <boxGeometry args={[0.036, 1.05, 0.036]} />
            {glossBlackMat}
          </mesh>
        ))}
        {[-0.36, -0.12, 0.12, 0.36].map((dy, i) => (
          <mesh key={i} position={[0.01, dy, 0]}>
            <boxGeometry args={[0.03, 0.032, 0.3]} />
            {skidSilverMat}
          </mesh>
        ))}
      </group>

      {/* FRONT FASCIA — unmistakably original Defender 110 */}
      {/* Upper louvered dark grille slot */}
      <mesh position={[0, 0.96, 2.41]}>
        <boxGeometry args={[1.14, 0.21, 0.06]} />
        <meshStandardMaterial map={grilleTex} roughness={0.45} metalness={0.55} />
      </mesh>
      {/* Signature single satin silver horizontal grille bar */}
      <mesh position={[0, 0.96, 2.44]}>
        <boxGeometry args={[1.1, 0.04, 0.03]} />
        {skidSilverMat}
      </mesh>
      {/* Authentic offset heritage green Land Rover oval badge on grille */}
      <mesh position={[0.36, 0.96, 2.456]}>
        <planeGeometry args={[0.2, 0.1]} />
        <meshStandardMaterial map={lrOvalTex} transparent roughness={0.32} metalness={0.4} />
      </mesh>
      {/* Lower radiator intake grille */}
      <mesh position={[0, 0.65, 2.415]}>
        <boxGeometry args={[1.08, 0.26, 0.065]} />
        <meshStandardMaterial map={grilleTex} roughness={0.52} metalness={0.42} />
      </mesh>
      {/* Satin silver sculpted lower front bumper / bash guard */}
      <mesh position={[0, 0.45, 2.39]} rotation={[0.26, 0, 0]}>
        <boxGeometry args={[1.38, 0.2, 0.2]} />
        {skidSilverMat}
      </mesh>
      {/* Flagship gloss-black A-frame expedition bull bar + amber fog pods */}
      <group position={[0, 0.58, 2.52]}>
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[0.92, 0.052, 0.052]} />
          {glossBlackMat}
        </mesh>
        {[-0.44, 0.44].map((x, i) => (
          <mesh key={i} position={[x, 0.06, -0.02]} rotation={[0.14, 0, Math.sign(x) * -0.1]}>
            <boxGeometry args={[0.052, 0.56, 0.052]} />
            {glossBlackMat}
          </mesh>
        ))}
        {[-0.36, 0.36].map((x, i) => (
          <group key={i} position={[x, 0.34, 0.025]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.052, 0.058, 0.06, 18]} />
              {glossBlackMat}
            </mesh>
            <mesh position={[0, 0, 0.032]}>
              <circleGeometry args={[0.038, 18]} />
              <meshStandardMaterial
                color="#ffdba0"
                emissive="#ffb85c"
                emissiveIntensity={headlightsOn ? 1.9 : 0.12}
                toneMapped={false}
              />
            </mesh>
          </group>
        ))}
      </group>
      {/* Subtle bronze/champagne OCTA flagship accent badge bar */}
      <mesh position={[-0.38, 0.96, 2.456]}>
        <boxGeometry args={[0.16, 0.022, 0.012]} />
        <meshStandardMaterial color="#e0b882" metalness={0.9} roughness={0.22} />
      </mesh>
      {/* Signature exposed front red anodized recovery tow hooks */}
      {[-0.48, 0.48].map((x, i) => (
        <mesh key={i} position={[x, 0.45, 2.48]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.048, 0.016, 10, 20]} />
          <meshStandardMaterial color="#b82e26" metalness={0.72} roughness={0.28} />
        </mesh>
      ))}
      {/* Corner cooling intake vents */}
      {[-0.76, 0.76].map((x, i) => (
        <mesh key={i} position={[x, 0.67, 2.4]}>
          <boxGeometry args={[0.25, 0.24, 0.055]} />
          <meshStandardMaterial map={grilleTex} roughness={0.55} />
        </mesh>
      ))}

      {/* Signature Defender Matrix LED Headlamps: gloss-black bezel, half-halo ring, projector lens & amber side marker */}
      {[-0.74, 0.74].map((x, i) => (
        <group key={i} position={[x, 0.96, 2.42]}>
          {/* Gloss-black recessed housing */}
          <mesh>
            <boxGeometry args={[0.38, 0.24, 0.065]} />
            {glossBlackMat}
          </mesh>
          {/* Circular LED DRL signature halo */}
          <mesh position={[0, 0, 0.036]}>
            <torusGeometry args={[0.076, 0.013, 14, 36]} />
            <meshStandardMaterial
              color="#fffaf0"
              emissive="#fff2d6"
              emissiveIntensity={headlightsOn ? 3.0 : 0.25}
              toneMapped={false}
            />
          </mesh>
          {/* Bright projector lens core */}
          <mesh position={[0, 0, 0.034]}>
            <circleGeometry args={[0.045, 24]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#e8f0ff"
              emissiveIntensity={headlightsOn ? 2.5 : 0.12}
              toneMapped={false}
            />
          </mesh>
          {/* Inner glowing horizontal DRL tab */}
          <mesh position={[-Math.sign(x) * 0.125, 0, 0.036]}>
            <boxGeometry args={[0.062, 0.018, 0.01]} />
            <meshStandardMaterial
              color="#fff7e6"
              emissive="#ffe2b0"
              emissiveIntensity={headlightsOn ? 2.2 : 0.15}
              toneMapped={false}
            />
          </mesh>
          {/* Subtle amber outer edge side marker */}
          <mesh position={[Math.sign(x) * 0.155, -0.06, 0.036]}>
            <boxGeometry args={[0.036, 0.022, 0.01]} />
            <meshStandardMaterial color="#e08830" emissive="#e08830" emissiveIntensity={headlightsOn ? 1.2 : 0.1} />
          </mesh>
        </group>
      ))}

      {/* Soft feathered radial ground light pools ahead of headlamps (zero sharp edges) */}
      {headlightsOn &&
        [-0.74, 0.74].map((x, i) => (
          <mesh key={i} position={[x, 0.022, 3.85]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.0, 3.6]} />
            <meshBasicMaterial
              map={glowTex}
              color="#fff0d4"
              transparent
              opacity={0.14}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}

      {/* Glare-free front BHOWMA license plate */}
      <mesh position={[0, 0.74, 2.455]}>
        <planeGeometry args={[0.56, 0.14]} />
        <meshStandardMaterial map={plateTex} roughness={0.96} metalness={0.0} />
      </mesh>

      {/* REAR FASCIA */}
      {[-0.84, 0.84].map((x, i) => (
        <group key={i} position={[x, 1.04, -2.315]}>
          <mesh>
            <boxGeometry args={[0.18, 0.46, 0.075]} />
            {glossBlackMat}
          </mesh>
          {[0.125, -0.125].map((dy, j) => (
            <mesh key={j} position={[0, dy, -0.042]}>
              <boxGeometry args={[0.1, 0.12, 0.015]} />
              <meshStandardMaterial
                color="#ff3b2f"
                emissive="#e02218"
                emissiveIntensity={headlightsOn ? 2.4 : 0.6}
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>
      ))}
      <mesh position={[0, 0.47, -2.31]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[1.4, 0.19, 0.17]} />
        {skidSilverMat}
      </mesh>
      {/* Flagship V8 quad dark-chrome exhaust tips */}
      {[-0.56, -0.42, 0.42, 0.56].map((x, i) => (
        <mesh key={i} position={[x, 0.38, -2.36]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.042, 0.042, 0.12, 16, 1, true]} />
          <meshStandardMaterial color="#8b949e" metalness={0.95} roughness={0.18} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <mesh position={[0, 0.72, -2.375]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[0.52, 0.13]} />
        <meshStandardMaterial map={plateTex} roughness={0.96} metalness={0.0} />
      </mesh>
      {/* Full-size rear tailgate-mounted spare wheel with protective gloss-black ring */}
      <group position={[0, 1.08, -2.47]} rotation={[0, Math.PI / 2, 0]}>
        <DefenderWheel position={[0, 0, 0]} isLeft={false} treadTex={treadTex} />
        <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.455, 0.025, 10, 44]} />
          {glossBlackMat}
        </mesh>
      </group>

      {/* Four massive 22" Defender V8/OCTA wheels planted cleanly on y = 0.00 (wide commanding stance) */}
      <DefenderWheel position={[-0.98, 0.455, 1.5]} isLeft={true} treadTex={treadTex} />
      <DefenderWheel position={[0.98, 0.455, 1.5]} isLeft={false} treadTex={treadTex} />
      <DefenderWheel position={[-0.98, 0.455, -1.52]} isLeft={true} treadTex={treadTex} />
      <DefenderWheel position={[0.98, 0.455, -1.52]} isLeft={false} treadTex={treadTex} />

      {/* Removed bumper-height spotLight that washed out BHOWMA lettering; floor glow pools handle headlight bounce cleanly */}
    </group>
  );
}
