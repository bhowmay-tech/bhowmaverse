import * as THREE from 'three';

/**
 * Spatial coordinates for every dimension in BHOWMAVERSE.
 * Arranged along a winding cinematic 3D journey through obsidian space.
 */
export const WORLD_CENTERS = {
  gateway: new THREE.Vector3(0, 2.2, 26),
  origin: new THREE.Vector3(0, 0, 0),
  thinking: new THREE.Vector3(44, 10, -54),
  technology: new THREE.Vector3(-12, 6, -124),
  creation: new THREE.Vector3(-68, 2, -182),
  next: new THREE.Vector3(-24, 10, -258),
};

// Camera rail positions carefully choreographed with unobstructed hero vantage points.
// Key world hero anchor indices are tracked in WORLD_HERO_POINT_INDEX below so focusT
// is ALWAYS computed dynamically from exact spline arc-length.
const CAMERA_POS_POINTS = [
  // 0–2: Intro Gateway -> Approach (0..2)
  new THREE.Vector3(0, 2.4, 58),
  new THREE.Vector3(0, 2.3, 38),
  new THREE.Vector3(0, 2.2, 20),

  // 3–5: WORLD 01 — THE ORIGIN (Gagan standing in front of his giant flagship Defender 110 V8/OCTA)
  new THREE.Vector3(-0.22, 2.22, 12.8), // 3: commanding full frame of huge Defender + Gagan + towering BHOWMAVERSE
  new THREE.Vector3(-1.8, 2.42, 13.6),  // 4: gentle reveal drift across Defender front quarter
  new THREE.Vector3(-9.6, 4.3, 3.6),    // 5: graceful exit banking toward Thinking

  // 6–7: Transition -> Thinking
  new THREE.Vector3(14, 9.5, -18),
  new THREE.Vector3(31, 12.8, -32),

  // 8–10: WORLD 02 — THE THINKING DIMENSION (center 44,10,-54)
  new THREE.Vector3(44, 12.8, -35.5), // 8: hero clear unobstructed frame of torus-knot + stairs
  new THREE.Vector3(58, 12.0, -49),
  new THREE.Vector3(46, 9.2, -74),

  // 11–12: Transition -> Technology
  new THREE.Vector3(22, 8.2, -92),
  new THREE.Vector3(1, 7.8, -101),

  // 13–15: WORLD 03 — THE TECHNOLOGY REALM (center -12,6,-124)
  new THREE.Vector3(-12, 7.2, -104.5), // 13: unobstructed wide hero view into the server cathedral
  new THREE.Vector3(-17, 6.8, -110.5),
  new THREE.Vector3(-18, 6.0, -140),

  // 16–17: Transition -> Creation
  new THREE.Vector3(-42, 5.2, -155),
  new THREE.Vector3(-62, 4.4, -162),

  // 18–20: WORLD 04 — THE CREATION CHAMBER (Grand 3-tier amphitheater housing ALL 29 monoliths!)
  new THREE.Vector3(-68, 4.2, -154.5), // 18: grand panoramic framing of all 4 Flagship + 10 Major + 15 Minor monoliths
  new THREE.Vector3(-62, 3.8, -158.0),
  new THREE.Vector3(-68, 4.2, -206),

  // 21–22: Ascent -> Next Dimension
  new THREE.Vector3(-48, 6.2, -214),
  new THREE.Vector3(-32, 9.6, -226),

  // 23–24: WORLD 05 — THE NEXT DIMENSION (center -24,10,-258; portal at z -304)
  new THREE.Vector3(-24, 12.5, -232), // 23: hero vista framing islands + colossal soft-glow horizon portal
  new THREE.Vector3(-24, 13.2, -244),
];

const CAMERA_LOOK_POINTS = [
  // 0–2: Intro Gateway
  new THREE.Vector3(0, 2.2, 18),
  new THREE.Vector3(0, 2.2, 10),
  new THREE.Vector3(0, 1.9, 0),

  // 3–5: WORLD 01 — THE ORIGIN
  new THREE.Vector3(-0.28, 1.0, -0.2), // centered cleanly on bigger Defender + Gagan + BHOWMAVERSE above dock
  new THREE.Vector3(0.05, 1.25, -0.25),
  new THREE.Vector3(12, 4.5, -14),

  // 6–7: Transition -> Thinking
  new THREE.Vector3(38, 10.5, -48),
  new THREE.Vector3(44, 10.4, -54),

  // 8–10: WORLD 02 — THE THINKING DIMENSION
  new THREE.Vector3(44, 9.2, -54),
  new THREE.Vector3(44, 10.0, -54),
  new THREE.Vector3(26, 8.2, -82),

  // 11–12: Transition -> Technology
  new THREE.Vector3(-2, 6.2, -112),
  new THREE.Vector3(-12, 5.8, -124),

  // 13–15: WORLD 03 — THE TECHNOLOGY REALM
  new THREE.Vector3(-12, 5.2, -124),
  new THREE.Vector3(-12, 5.6, -124),
  new THREE.Vector3(-32, 4.8, -152),

  // 16–17: Transition -> Creation
  new THREE.Vector3(-62, 2.6, -180),
  new THREE.Vector3(-68, 2.2, -188),

  // 18–20: WORLD 04 — THE CREATION CHAMBER
  new THREE.Vector3(-68, 0.9, -190.5),
  new THREE.Vector3(-68, 1.3, -190.5),
  new THREE.Vector3(-42, 1.5, -214),

  // 21–22: Ascent -> Next Dimension
  new THREE.Vector3(-36, 9.2, -246),
  new THREE.Vector3(-24, 12.2, -278),

  // 23–24: WORLD 05 — THE NEXT DIMENSION
  new THREE.Vector3(-24, 12.8, -302),
  new THREE.Vector3(-24, 13.6, -308),
];

export const cameraPositionCurve = new THREE.CatmullRomCurve3(CAMERA_POS_POINTS, false, 'centripetal', 0.48);
export const cameraLookCurve = new THREE.CatmullRomCurve3(CAMERA_LOOK_POINTS, false, 'centripetal', 0.48);

/**
 * Exact normalized arc-length parameter `t` for a control point index on the curve.
 * Eliminates hand-estimated focus offsets completely.
 */
export function getCurveTForPointIndex(pointIndex: number): number {
  const total = CAMERA_POS_POINTS.length - 1;
  const clamped = Math.max(0, Math.min(total, pointIndex));
  return clamped / total;
}

export const WORLD_HERO_T = {
  origin: getCurveTForPointIndex(3),
  thinking: getCurveTForPointIndex(8),
  technology: getCurveTForPointIndex(13),
  creation: getCurveTForPointIndex(18),
  next: getCurveTForPointIndex(23),
};

/**
 * Returns subtle dynamic FOV modulation for cinematic breathing & speed sensation.
 */
export function getTargetFov(t: number, velocity: number, isMobile: boolean): number {
  const base = isMobile ? 58 : 48;
  let worldOffset = 0;
  if (t < 0.08) worldOffset = 6 * (1 - t / 0.08);
  else if (t > 0.85) worldOffset = 4;
  const speedBoost = Math.min(Math.abs(velocity) * 24, 6.5);
  return base + worldOffset + speedBoost;
}
