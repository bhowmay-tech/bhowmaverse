import * as THREE from 'three';

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

/** Brushed dark anodized titanium roughness/bump texture */
export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 2400; i++) {
    const y = Math.random() * 512;
    const alpha = 0.04 + Math.random() * 0.1;
    const shade = Math.random() > 0.5 ? 215 : 45;
    ctx.strokeStyle = `rgba(${shade},${shade},${shade},${alpha})`;
    ctx.lineWidth = 0.6 + Math.random() * 1.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y + (Math.random() - 0.5) * 1.5);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/** Subtle wet-concrete roughness map for the obsidian showroom studio floor */
export function createWetFloorRoughnessTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = '#2c2c2c';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle puddle reflections
  for (let i = 0; i < 42; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 28 + Math.random() * 88;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    const v = Math.random() > 0.45 ? 16 : 82;
    grad.addColorStop(0, `rgba(${v},${v},${v},0.35)`);
    grad.addColorStop(1, 'rgba(44,44,44,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine expansion joints
  ctx.strokeStyle = 'rgba(110,110,110,0.4)';
  ctx.lineWidth = 1.2;
  for (let g = 0; g <= 512; g += 128) {
    ctx.beginPath();
    ctx.moveTo(g, 0);
    ctx.lineTo(g, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, g);
    ctx.lineTo(512, g);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}

/** All-terrain tire tread bump texture for Land Rover Defender */
export function createTireTreadTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 128);
  ctx.fillStyle = '#1f1f1f';
  ctx.fillRect(0, 0, 512, 128);

  ctx.fillStyle = '#dcdcdc';
  for (let x = 0; x < 512; x += 24) {
    // Outer shoulder blocks
    ctx.fillRect(x + 2, 6, 16, 28);
    ctx.fillRect((x + 12) % 512, 94, 16, 28);
    // Center staggered chevron blocks
    ctx.beginPath();
    ctx.moveTo(x + 3, 42);
    ctx.lineTo(x + 17, 42);
    ctx.lineTo(x + 22, 60);
    ctx.lineTo(x + 8, 60);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x + 10, 68);
    ctx.lineTo(x + 24, 68);
    ctx.lineTo(x + 19, 86);
    ctx.lineTo(x + 5, 86);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

/** Architectural license plate texture for the Defender (glare-resistant high contrast) */
export function createLicensePlateTexture(label = 'BHOWMA'): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 128);
  ctx.fillStyle = '#0c0e12';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#7e8792';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 496, 112);

  ctx.fillStyle = '#cfa670';
  ctx.fillRect(14, 14, 42, 100);
  ctx.fillStyle = '#0b0d10';
  ctx.font = '700 22px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('110', 35, 64);

  ctx.fillStyle = '#e6e2da';
  ctx.font = '700 62px sans-serif';
  ctx.fillText(label, 282, 67);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Iconic spaced "D E F E N D E R" bonnet lettering strip (bold high-contrast satin silver) */
export function createDefenderBadgeTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(1024, 160);
  ctx.clearRect(0, 0, 1024, 160);

  const letters = ['D', 'E', 'F', 'E', 'N', 'D', 'E', 'R'];
  ctx.font = '800 96px "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Crisp dark drop shadow so lettering pops sharply on every paint finish
  ctx.fillStyle = 'rgba(0,0,0,0.82)';
  letters.forEach((ch, i) => {
    const x = 92 + i * 120;
    ctx.fillText(ch, x, 86);
  });

  // Bright satin chrome lettering
  ctx.fillStyle = '#eef2f6';
  letters.forEach((ch, i) => {
    const x = 92 + i * 120;
    ctx.fillText(ch, x, 80);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Realistic Land Rover Defender front radiator grille mesh texture */
export function createGrilleMeshTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 128);
  ctx.fillStyle = '#07080a';
  ctx.fillRect(0, 0, 512, 128);

  // Horizontal louvered ribs
  for (let y = 10; y < 128; y += 22) {
    ctx.fillStyle = '#1b1f25';
    ctx.fillRect(0, y, 512, 10);
    ctx.fillStyle = '#2d333c';
    ctx.fillRect(0, y, 512, 2);
  }
  // Fine vertical mesh struts
  ctx.fillStyle = 'rgba(10,12,15,0.65)';
  for (let x = 0; x < 512; x += 26) {
    ctx.fillRect(x, 0, 6, 128);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Subtle oval Land Rover grille badge texture */
export function createLandRoverBadgeTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(256, 128);
  ctx.clearRect(0, 0, 256, 128);

  // Chrome outer ring
  ctx.fillStyle = '#c8d0d8';
  ctx.beginPath();
  ctx.ellipse(128, 64, 118, 54, 0, 0, Math.PI * 2);
  ctx.fill();

  // Heritage dark racing green oval interior
  ctx.fillStyle = '#123a29';
  ctx.beginPath();
  ctx.ellipse(128, 64, 106, 44, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#e8edf2';
  ctx.font = '700 26px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LAND', 128, 51);
  ctx.fillText('ROVER', 128, 79);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Authentic diamond chequer-plate bump texture for Defender wing-top pads */
export function createChequerPlateTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(256, 256);
  ctx.fillStyle = '#202226';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#8b929c';
  for (let y = 16; y < 256; y += 32) {
    for (let x = 16; x < 256; x += 32) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(((x + y) / 32) % 2 === 0 ? Math.PI / 4 : -Math.PI / 4);
      ctx.fillRect(-7, -2.5, 14, 5);
      ctx.restore();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2);
  return tex;
}

/** Crisp "110" fender vent graphic badge */
export function createDefender110BadgeTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(256, 128);
  ctx.fillStyle = '#111419';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#606874';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 120);

  // Diagonal louver vents
  ctx.strokeStyle = '#38404d';
  ctx.lineWidth = 7;
  for (let x = 22; x < 118; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x, 22);
    ctx.lineTo(x + 12, 106);
    ctx.stroke();
  }

  ctx.fillStyle = '#f2f5f8';
  ctx.font = '800 58px "Arial", sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText('110', 236, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Bespoke high-DPI gallery art plates for World 04 — The Creation Chamber */
export function createProjectPlateTexture(
  style: 'derma' | 'originate' | 'dream' | 'archive',
  title: string,
  code: string
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(768, 1024);

  if (style === 'derma') {
    const grad = ctx.createLinearGradient(0, 0, 768, 1024);
    grad.addColorStop(0, '#071012');
    grad.addColorStop(0.55, '#0f2529');
    grad.addColorStop(1, '#05080a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 768, 1024);

    // Organic cellular / botanical intelligence rings
    for (let i = 0; i < 9; i++) {
      ctx.strokeStyle = `rgba(142, 191, 184, ${0.12 + i * 0.045})`;
      ctx.lineWidth = i === 4 ? 2.6 : 1.2;
      ctx.beginPath();
      ctx.ellipse(384, 460, 80 + i * 30, 110 + i * 36, -0.18 + i * 0.04, 0, Math.PI * 2);
      ctx.stroke();
    }
    const glow = ctx.createRadialGradient(384, 450, 10, 384, 450, 220);
    glow.addColorStop(0, 'rgba(182, 224, 217, 0.34)');
    glow.addColorStop(1, 'rgba(15, 37, 41, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 768, 1024);

    ctx.fillStyle = '#d7ebe7';
    ctx.font = '500 22px monospace';
    ctx.fillText('AI · SKIN & HAIR SAFETY', 64, 150);
  } else if (style === 'originate') {
    const grad = ctx.createLinearGradient(0, 0, 768, 1024);
    grad.addColorStop(0, '#0d0906');
    grad.addColorStop(0.5, '#1e160f');
    grad.addColorStop(1, '#060504');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 768, 1024);

    // Monumental brutalist perspective arches
    for (let i = 0; i < 8; i++) {
      const s = 60 + i * 48;
      ctx.strokeStyle = `rgba(224, 184, 130, ${0.14 + (7 - i) * 0.06})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(384, 470, s, Math.PI, 0);
      ctx.lineTo(384 + s, 760);
      ctx.moveTo(384 - s, 470);
      ctx.lineTo(384 - s, 760);
      ctx.stroke();
    }
    ctx.fillStyle = '#e0b882';
    ctx.font = '500 22px monospace';
    ctx.fillText("ST. PETER'S · FLAGSHIP EXPERIENCE", 64, 150);
  } else if (style === 'dream') {
    const grad = ctx.createLinearGradient(0, 0, 768, 1024);
    grad.addColorStop(0, '#060a10');
    grad.addColorStop(0.5, '#101d2e');
    grad.addColorStop(1, '#05070b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 768, 1024);

    // Architectural blueprint node flow
    const nodes = [
      [190, 620],
      [330, 480],
      [440, 560],
      [570, 350],
      [360, 310],
    ];
    ctx.strokeStyle = 'rgba(137, 169, 201, 0.45)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < nodes.length - 1; i++) {
      ctx.beginPath();
      ctx.moveTo(nodes[i][0], nodes[i][1]);
      ctx.lineTo(nodes[i + 1][0], nodes[i + 1][1]);
      ctx.stroke();
    }
    nodes.forEach(([nx, ny], idx) => {
      ctx.strokeStyle = 'rgba(232, 238, 245, 0.8)';
      ctx.beginPath();
      ctx.arc(nx, ny, 14 + idx * 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#89a9c9';
      ctx.beginPath();
      ctx.arc(nx, ny, 5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.strokeStyle = 'rgba(137, 169, 201, 0.12)';
    for (let y = 200; y < 780; y += 48) {
      ctx.beginPath();
      ctx.moveTo(64, y);
      ctx.lineTo(704, y);
      ctx.stroke();
    }
    ctx.fillStyle = '#b4cde6';
    ctx.font = '500 22px monospace';
    ctx.fillText('IDEA → WORKFLOW → REALITY', 64, 150);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 768, 1024);
    grad.addColorStop(0, '#09090b');
    grad.addColorStop(0.55, '#17171c');
    grad.addColorStop(1, '#050507');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 768, 1024);

    // Minimal horizon portal ring
    ctx.strokeStyle = 'rgba(224, 184, 130, 0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(384, 460, 175, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(184, 194, 204, 0.25)';
    ctx.beginPath();
    ctx.arc(384, 460, 225, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#c8c3ba';
    ctx.font = '500 22px monospace';
    ctx.fillText('RESERVED · UPCOMING BUILDS', 64, 150);
  }

  // Editorial framing & typography
  ctx.strokeStyle = 'rgba(242, 240, 235, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, 704, 960);

  ctx.fillStyle = 'rgba(242, 240, 235, 0.62)';
  ctx.font = '400 20px monospace';
  ctx.fillText(code, 64, 104);

  ctx.fillStyle = '#f2f0eb';
  ctx.font = '700 62px sans-serif';
  const words = title.split(' ');
  if (words.length > 2) {
    ctx.fillText(words.slice(0, 2).join(' '), 64, 835);
    ctx.fillText(words.slice(2).join(' '), 64, 902);
  } else {
    ctx.fillText(title, 64, 868);
  }

  ctx.fillStyle = 'rgba(224, 184, 130, 0.85)';
  ctx.font = '400 20px monospace';
  ctx.fillText('INSPECT DOSSIER  →', 64, 946);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Crisp, lightweight gallery plate texture for all 29 3D monoliths inside World 04 */
export function createEcosystemMonolithTexture(
  code: string,
  title: string,
  category: string,
  tier: 'featured' | 'major' | 'minor',
  palette: [string, string, string],
  isLive: boolean
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(384, 512);
  const [bg, accent, accent2] = palette;
  const tierColor = tier === 'featured' ? '#f2f0eb' : tier === 'major' ? '#e0b882' : '#8cb3d9';

  const grad = ctx.createLinearGradient(0, 0, 384, 512);
  grad.addColorStop(0, bg);
  grad.addColorStop(0.55, '#090d14');
  grad.addColorStop(1, '#05070b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 384, 512);

  // Subtle ambient radial halo
  const halo = ctx.createRadialGradient(210, 210, 12, 210, 210, 190);
  halo.addColorStop(0, `${accent}44`);
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 384, 512);

  // Top tier crown bar
  ctx.fillStyle = tierColor;
  ctx.fillRect(0, 0, 384, tier === 'featured' ? 9 : 6);

  // Outer gallery hairline
  ctx.strokeStyle = 'rgba(242,240,235,0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, 352, 480);

  // Minimal geometric center emblem
  ctx.strokeStyle = `${accent}77`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(192, 215, tier === 'featured' ? 76 : 62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = `${accent2}55`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(192, 215, tier === 'featured' ? 50 : 38, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(192, 215, tier === 'featured' ? 14 : 10, 0, Math.PI * 2);
  ctx.fill();

  // Header metadata
  ctx.fillStyle = tierColor;
  ctx.font = '700 17px monospace';
  ctx.fillText(code, 30, 56);

  if (isLive) {
    ctx.fillStyle = '#6ee7b7';
    ctx.beginPath();
    ctx.arc(342, 49, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(242,240,235,0.62)';
  ctx.font = '500 14px monospace';
  ctx.fillText(category.toUpperCase().slice(0, 22), 30, 82);

  // Wrapped project title
  ctx.fillStyle = '#f2f0eb';
  ctx.font = '800 30px sans-serif';
  const words = title.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > 316 && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  const shown = lines.slice(0, 3);
  const startY = 426 - (shown.length - 1) * 34;
  shown.forEach((ln, i) => ctx.fillText(ln, 30, startY + i * 34));

  // Footer cue
  ctx.fillStyle = tierColor;
  ctx.font = '600 13px monospace';
  ctx.fillText(isLive ? 'LIVE / PUBLISHED  →' : 'OPEN DOSSIER  →', 30, 474);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Monumental high-DPI luxury metallic "BHOWMAVERSE" hero backdrop wordmark texture */
export function drawBrandBackdropCanvas(
  canvas: HTMLCanvasElement,
  brand = 'BHOWMAVERSE',
  tagline = 'ONE HUMAN  ·  MULTIPLE DIMENSIONS  ·  INFINITE POSSIBILITIES'
): void {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  // Soft elliptical ambient warm glow that fades cleanly to 0 alpha well before ALL canvas edges
  ctx.save();
  ctx.translate(w / 2, h * 0.56);
  ctx.scale(1, 0.24);
  const aura = ctx.createRadialGradient(0, 0, 20, 0, 0, w * 0.44);
  aura.addColorStop(0, 'rgba(224, 184, 130, 0.18)');
  aura.addColorStop(0.55, 'rgba(224, 184, 130, 0.05)');
  aura.addColorStop(1, 'rgba(224, 184, 130, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.44, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Fine architectural hairline top rule + tagline eyebrow
  ctx.font = '500 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(224, 184, 130, 0.85)';
  ctx.fillText(tagline, w / 2, h * 0.22);

  // Delicate flanking champagne hairlines
  const lineGradL = ctx.createLinearGradient(w * 0.08, 0, w * 0.24, 0);
  lineGradL.addColorStop(0, 'rgba(224, 184, 130, 0)');
  lineGradL.addColorStop(1, 'rgba(224, 184, 130, 0.55)');
  ctx.fillStyle = lineGradL;
  ctx.fillRect(w * 0.08, h * 0.22 - 1, w * 0.16, 2);

  const lineGradR = ctx.createLinearGradient(w * 0.76, 0, w * 0.92, 0);
  lineGradR.addColorStop(0, 'rgba(224, 184, 130, 0.55)');
  lineGradR.addColorStop(1, 'rgba(224, 184, 130, 0)');
  ctx.fillStyle = lineGradR;
  ctx.fillRect(w * 0.76, h * 0.22 - 1, w * 0.16, 2);

  // Monumental display wordmark with manual precision kerning so all 11 letters sit razor-balanced
  const chars = brand.split('');
  const fontSize = 208;
  ctx.font = `800 ${fontSize}px "Syne", "Arial Black", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const letterSpacing = 18;
  const charWidths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth =
    charWidths.reduce((sum, cw) => sum + cw, 0) + letterSpacing * (chars.length - 1);
  // Fit safely inside 92% of canvas width regardless of font fallback width
  const scaleX = totalWidth > w * 0.92 ? (w * 0.92) / totalWidth : 1;

  ctx.save();
  ctx.translate(w / 2, h * 0.58);
  ctx.scale(scaleX, 1);

  // Luxury brushed platinum -> warm champagne metallic vertical gradient
  const textGrad = ctx.createLinearGradient(0, -fontSize * 0.52, 0, fontSize * 0.52);
  textGrad.addColorStop(0, 'rgba(255, 252, 245, 0.96)');
  textGrad.addColorStop(0.45, 'rgba(240, 232, 218, 0.92)');
  textGrad.addColorStop(0.78, 'rgba(224, 184, 130, 0.88)');
  textGrad.addColorStop(1, 'rgba(168, 128, 78, 0.68)');

  // Outer warm glow pass
  ctx.shadowColor = 'rgba(224, 184, 130, 0.38)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 8;

  let cursorX = -totalWidth / 2;
  chars.forEach((ch, idx) => {
    const cx = cursorX + charWidths[idx] / 2;
    ctx.fillStyle = textGrad;
    ctx.fillText(ch, cx, 0);
    cursorX += charWidths[idx] + letterSpacing;
  });

  // Crisp subtle champagne inner rim outline for sculpted architectural legibility
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = 'rgba(255, 245, 224, 0.36)';
  cursorX = -totalWidth / 2;
  chars.forEach((ch, idx) => {
    const cx = cursorX + charWidths[idx] / 2;
    ctx.strokeText(ch, cx, 0);
    cursorX += charWidths[idx] + letterSpacing;
  });

  ctx.restore();

  // Subtle architectural baseline rule anchoring the letters behind the car & portrait
  const baseGrad = ctx.createLinearGradient(w * 0.12, 0, w * 0.88, 0);
  baseGrad.addColorStop(0, 'rgba(224, 184, 130, 0)');
  baseGrad.addColorStop(0.5, 'rgba(224, 184, 130, 0.48)');
  baseGrad.addColorStop(1, 'rgba(224, 184, 130, 0)');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(w * 0.12, h * 0.86, w * 0.76, 2);
}

/** Subtle radial glow sprite for atmospheric particles & headlamp halos */
export function createSoftGlowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(128, 128);
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.22, 'rgba(255,255,255,0.65)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.12)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}
