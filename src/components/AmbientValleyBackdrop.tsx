import React, {useEffect, useRef} from 'react';
import ambientValleyImg from '../assets/images/ambient_monk_valley_backdrop_1796664583116.jpg';

interface Raindrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  opacity: number;
  width: number;
}

interface Petal {
  x: number;
  y: number;
  rx: number;
  ry: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rot: number;
  rotSpeed: number;
  color: string;
}

const PETAL_COLORS = [
  'rgba(243, 211, 107, 0.44)',
  'rgba(246, 196, 92, 0.38)',
  'rgba(235, 168, 72, 0.34)',
  'rgba(255, 232, 158, 0.36)',
];

interface WaterStreamRibbon {
  t: number;
  lane: number;
  speed: number;
  length: number;
  width: number;
  phase: number;
  wobble: number;
  alpha: number;
}

interface FoamPlume {
  t: number;
  lane: number;
  speed: number;
  rx: number;
  ry: number;
  phase: number;
  alpha: number;
}

interface WaterRipple {
  u: number;
  v: number;
  radius: number;
  maxRadius: number;
  speed: number;
  alpha: number;
  doubleRing: boolean;
  reusable: boolean;
}

interface RockCascadeNode {
  u: number;
  v: number;
  scale: number;
  flowAngle: number; // radians along local river current
  hasMist: boolean;
  phase: number;
}

interface SunGlint {
  t: number;
  lane: number;
  speed: number;
  phase: number;
  twinkleFreq: number;
  size: number;
  warm: boolean;
}

interface LeapingFish {
  active: boolean;
  startU: number;
  startV: number;
  endU: number;
  endV: number;
  arcHeight: number; // in normalized drawH units
  progress: number; // 0..1
  speed: number;
  size: number;
  flipDir: 1 | -1;
  splashedOut: boolean;
  splashedIn: boolean;
  nextSpawnFrame: number;
}

interface SplashDroplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
}

// Exact normalized (u, v) river bank coordinates traced from ambient_monk_valley_backdrop_1796664583116.jpg
const RIVER_PROFILE: readonly {v: number; uL: number; uR: number}[] = [
  {v: 0.64, uL: 0.60, uR: 0.70},
  {v: 0.67, uL: 0.54, uR: 0.72},
  {v: 0.70, uL: 0.43, uR: 0.69},
  {v: 0.73, uL: 0.47, uR: 0.79},
  {v: 0.76, uL: 0.55, uR: 0.90},
  {v: 0.80, uL: 0.63, uR: 0.97},
  {v: 0.84, uL: 0.69, uR: 1.00},
  {v: 0.875, uL: 0.54, uR: 0.99},
  {v: 0.91, uL: 0.34, uR: 0.94},
  {v: 0.95, uL: 0.30, uR: 0.84},
  {v: 0.99, uL: 0.36, uR: 0.74},
];

// Center river boulders & rocky riverbank stone positions traced directly from the photograph
const ROCK_CASCADE_NODES: readonly RockCascadeNode[] = [
  // Upper-mid center stones & left/right edges
  {u: 0.62, v: 0.675, scale: 0.52, flowAngle: 1.85, hasMist: false, phase: 0.3},
  {u: 0.495, v: 0.715, scale: 0.62, flowAngle: 1.28, hasMist: false, phase: 1.4},
  {u: 0.655, v: 0.712, scale: 0.6, flowAngle: 1.2, hasMist: false, phase: 2.2},
  // Mid-river rushing center boulders
  {u: 0.665, v: 0.758, scale: 0.88, flowAngle: 1.15, hasMist: true, phase: 0.9},
  {u: 0.77, v: 0.785, scale: 1.05, flowAngle: 1.18, hasMist: true, phase: 3.1},
  {u: 0.72, v: 0.822, scale: 0.96, flowAngle: 1.25, hasMist: true, phase: 4.5},
  // Right riverbank dark boulders
  {u: 0.905, v: 0.745, scale: 0.78, flowAngle: 1.42, hasMist: false, phase: 2.7},
  {u: 0.91, v: 0.806, scale: 1.22, flowAngle: 1.48, hasMist: true, phase: 1.8},
  {u: 0.955, v: 0.852, scale: 0.92, flowAngle: 1.82, hasMist: true, phase: 5.1},
  // Lower cascade boulders near the meditating Buddha's roots & foreground pool
  {u: 0.695, v: 0.858, scale: 1.14, flowAngle: 1.98, hasMist: true, phase: 3.9},
  {u: 0.54, v: 0.912, scale: 0.84, flowAngle: 2.1, hasMist: false, phase: 0.6},
  {u: 0.39, v: 0.952, scale: 0.68, flowAngle: 1.75, hasMist: false, phase: 2.1},
];

// Natural deep-channel fish leap anchor spots
const FISH_LEAP_ZONES: readonly {u: number; v: number; dx: number; dy: number}[] = [
  {u: 0.59, v: 0.74, dx: 0.085, dy: 0.014},
  {u: 0.74, v: 0.788, dx: 0.09, dy: 0.016},
  {u: 0.82, v: 0.848, dx: -0.095, dy: 0.018},
  {u: 0.55, v: 0.892, dx: 0.11, dy: 0.012},
  {u: 0.67, v: 0.922, dx: -0.105, dy: 0.015},
];

const RIVER_V_MIN = RIVER_PROFILE[0].v;
const RIVER_V_MAX = RIVER_PROFILE[RIVER_PROFILE.length - 1].v;

function sampleRiverBanks(v: number): {uL: number; uR: number; uC: number; halfW: number} {
  const clamped = Math.max(RIVER_V_MIN, Math.min(RIVER_V_MAX, v));
  for (let i = 0; i < RIVER_PROFILE.length - 1; i += 1) {
    const a = RIVER_PROFILE[i];
    const b = RIVER_PROFILE[i + 1];
    if (clamped >= a.v && clamped <= b.v) {
      const f = (clamped - a.v) / Math.max(0.0001, b.v - a.v);
      const uL = a.uL + (b.uL - a.uL) * f;
      const uR = a.uR + (b.uR - a.uR) * f;
      const uC = (uL + uR) * 0.5;
      return {uL, uR, uC, halfW: (uR - uL) * 0.5};
    }
  }
  const last = RIVER_PROFILE[RIVER_PROFILE.length - 1];
  return {
    uL: last.uL,
    uR: last.uR,
    uC: (last.uL + last.uR) * 0.5,
    halfW: (last.uR - last.uL) * 0.5,
  };
}

function getRiverPointUV(t: number, lane: number): {u: number; v: number} {
  const v = RIVER_V_MIN + Math.max(0, Math.min(1, t)) * (RIVER_V_MAX - RIVER_V_MIN);
  const {uC, halfW} = sampleRiverBanks(v);
  return {u: uC + lane * halfW, v};
}

interface AmbientValleyBackdropProps {
  mode?: 'ambient' | 'splash';
}

export const AmbientValleyBackdrop: React.FC<AmbientValleyBackdropProps> = ({
  mode = 'ambient',
}) => {
  const isSplash = mode === 'splash';
  const imgRef = useRef<HTMLImageElement | null>(null);
  const riverCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const riverCanvas = riverCanvasRef.current;
    const canvas = canvasRef.current;
    if (!riverCanvas || !canvas) return;
    const rCtx = riverCanvas.getContext('2d');
    const ctx = canvas.getContext('2d');
    if (!rCtx || !ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (reducedMotion) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let drops: Raindrop[] = [];
    let petals: Petal[] = [];
    let ribbons: WaterStreamRibbon[] = [];
    let foams: FoamPlume[] = [];
    let ripples: WaterRipple[] = [];
    let glints: SunGlint[] = [];
    let splashDroplets: SplashDroplet[] = [];
    let fish: LeapingFish = {
      active: false,
      startU: 0.6,
      startV: 0.88,
      endU: 0.7,
      endV: 0.89,
      arcHeight: 0.045,
      progress: 0,
      speed: 0.017,
      size: 13,
      flipDir: 1,
      splashedOut: false,
      splashedIn: false,
      nextSpawnFrame: 95, // first leap arrives naturally ~1.6s in
    };

    // Compute exact object-fit: cover + scale-[1.01] mapping from normalized image (u, v) to viewport (x, y)
    const getCoverMetrics = () => {
      const img = imgRef.current;
      const natW = img && img.naturalWidth > 0 ? img.naturalWidth : 768;
      const natH = img && img.naturalHeight > 0 ? img.naturalHeight : 1365;
      const imgAspect = natW / natH;
      const viewAspect = width / Math.max(1, height);
      const scaleBoost = 1.01;

      let drawW: number;
      let drawH: number;
      if (viewAspect > imgAspect) {
        drawW = width * scaleBoost;
        drawH = (width / imgAspect) * scaleBoost;
      } else {
        drawH = height * scaleBoost;
        drawW = height * imgAspect * scaleBoost;
      }
      const offsetX = (width - drawW) * 0.5;
      const offsetY = (height - drawH) * 0.5;
      return {drawW, drawH, offsetX, offsetY};
    };

    const spawnRipple = (): WaterRipple => {
      const t = 0.14 + Math.random() * 0.84;
      const lane = (Math.random() - 0.5) * 1.48;
      const {u, v} = getRiverPointUV(t, lane);
      const depthScale = 0.45 + t * 0.95;
      return {
        u,
        v,
        radius: 1.2 * depthScale,
        maxRadius: (7 + Math.random() * 9) * depthScale,
        speed: (0.14 + Math.random() * 0.12) * depthScale,
        alpha: 0.24 + Math.random() * 0.18,
        doubleRing: Math.random() > 0.42,
        reusable: true,
      };
    };

    const spawnFishSplash = (
      u: number,
      v: number,
      screenX: number,
      screenY: number,
      scaleFactor: number,
      intensity: number,
    ) => {
      const dropletCount = Math.round(6 + intensity * 4);
      for (let i = 0; i < dropletCount; i += 1) {
        const spreadAngle = -Math.PI * (0.2 + Math.random() * 0.6);
        const speed = (1.1 + Math.random() * 1.8) * scaleFactor;
        splashDroplets.push({
          x: screenX + (Math.random() - 0.5) * 6 * scaleFactor,
          y: screenY + (Math.random() - 0.5) * 2 * scaleFactor,
          vx: Math.cos(spreadAngle) * speed * 0.72,
          vy: Math.sin(spreadAngle) * speed * 1.15 - 0.4,
          life: 0,
          maxLife: 24 + Math.random() * 18,
          radius: (0.9 + Math.random() * 1.15) * scaleFactor,
        });
      }

      // Add 2 expanding concentric surface ripples right at the splash point
      for (let k = 0; k < 2; k += 1) {
        ripples.push({
          u,
          v,
          radius: (2.2 + k * 2.5) * scaleFactor,
          maxRadius: (16 + k * 7) * scaleFactor,
          speed: (0.26 - k * 0.04) * scaleFactor,
          alpha: 0.42 - k * 0.08,
          doubleRing: true,
          reusable: false,
        });
      }
    };

    const triggerFishLeap = (currentFrame: number) => {
      const zone =
        FISH_LEAP_ZONES[Math.floor(Math.random() * FISH_LEAP_ZONES.length)];
      const jitterU = (Math.random() - 0.5) * 0.04;
      const jitterV = (Math.random() - 0.5) * 0.018;
      const flip = Math.random() > 0.5 ? 1 : -1;
      const startU = zone.u + jitterU;
      const startV = zone.v + jitterV;
      const dx = zone.dx * (0.85 + Math.random() * 0.3) * flip;
      const depthScale = 0.65 + ((startV - RIVER_V_MIN) / (RIVER_V_MAX - RIVER_V_MIN)) * 0.65;

      fish = {
        active: true,
        startU,
        startV,
        endU: Math.max(0.32, Math.min(0.95, startU + dx)),
        endV: Math.min(0.97, startV + zone.dy),
        arcHeight: (0.032 + Math.random() * 0.018) * depthScale,
        progress: 0,
        speed: 0.0155 + Math.random() * 0.0045,
        size: (11.5 + Math.random() * 4.5) * depthScale,
        flipDir: dx >= 0 ? 1 : -1,
        splashedOut: false,
        splashedIn: false,
        nextSpawnFrame: currentFrame + 210 + Math.floor(Math.random() * 200),
      };
    };

    const initParticles = (w: number, h: number) => {
      const dropCount = Math.min(96, Math.max(54, Math.floor((w * h) / 6800)));
      drops = Array.from({length: dropCount}, () => ({
        x: Math.random() * (w + 80) - 40,
        y: Math.random() * h,
        len: 10 + Math.random() * 14,
        speed: 3.4 + Math.random() * 3.1,
        opacity: 0.2 + Math.random() * 0.22,
        width: 0.7 + Math.random() * 0.55,
      }));

      const petalCount = w < 640 ? 8 : 11;
      petals = Array.from({length: petalCount}, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        rx: 2.2 + Math.random() * 2.2,
        ry: 1.1 + Math.random() * 1.1,
        speedY: 0.28 + Math.random() * 0.36,
        swayAmp: 0.25 + Math.random() * 0.45,
        swayFreq: 0.008 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      }));

      ribbons = Array.from({length: 34}, () => ({
        t: Math.random(),
        lane: (Math.random() - 0.5) * 1.62,
        speed: 0.0014 + Math.random() * 0.0016,
        length: 0.045 + Math.random() * 0.06,
        width: 1.1 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        wobble: 0.04 + Math.random() * 0.07,
        alpha: 0.15 + Math.random() * 0.17,
      }));

      foams = Array.from({length: 48}, () => ({
        t: Math.random() * 0.76,
        lane: (Math.random() - 0.5) * 1.54,
        speed: 0.0018 + Math.random() * 0.0022,
        rx: 4.5 + Math.random() * 9.5,
        ry: 1.4 + Math.random() * 2.8,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.17 + Math.random() * 0.25,
      }));

      ripples = Array.from({length: 14}, () => {
        const r = spawnRipple();
        r.radius = r.radius + Math.random() * (r.maxRadius - r.radius);
        return r;
      });

      glints = Array.from({length: 26}, () => ({
        t: 0.04 + Math.random() * 0.92,
        lane: (Math.random() - 0.5) * 1.44,
        speed: 0.00055 + Math.random() * 0.0008,
        phase: Math.random() * Math.PI * 2,
        twinkleFreq: 0.032 + Math.random() * 0.048,
        size: 1.8 + Math.random() * 2.8,
        warm: Math.random() > 0.35,
      }));

      splashDroplets = [];
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);

      riverCanvas.width = Math.floor(width * dpr);
      riverCanvas.height = Math.floor(height * dpr);
      rCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initParticles(width, height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }

    let frame = 0;
    const render = () => {
      if (document.hidden) {
        animId = window.requestAnimationFrame(render);
        return;
      }

      frame += 1;

      // ================================================================
      // A. LIVE FLOWING MOUNTAIN RIVER WATER, BOULDER FOAM & GLINTS
      // ================================================================
      rCtx.clearRect(0, 0, width, height);
      const {drawW, drawH, offsetX, offsetY} = getCoverMetrics();
      const uvToX = (u: number) => offsetX + u * drawW;
      const uvToY = (v: number) => offsetY + v * drawH;
      const pxScale = drawW / 768;

      rCtx.save();

      // Clip softly to the exact winding mountain river channel
      rCtx.beginPath();
      RIVER_PROFILE.forEach((pt, idx) => {
        const x = uvToX(pt.uL);
        const y = uvToY(pt.v);
        if (idx === 0) rCtx.moveTo(x, y);
        else rCtx.lineTo(x, y);
      });
      for (let i = RIVER_PROFILE.length - 1; i >= 0; i -= 1) {
        const pt = RIVER_PROFILE[i];
        rCtx.lineTo(uvToX(pt.uR), uvToY(pt.v));
      }
      rCtx.closePath();
      rCtx.clip();

      // 1. Continuous downward-flowing shimmering wave currents
      rCtx.lineCap = 'round';
      for (let i = 0; i < ribbons.length; i += 1) {
        const rb = ribbons[i];
        const rapidsFactor =
          rb.t > 0.2 && rb.t < 0.72
            ? 1.42
            : rb.t >= 0.72
              ? 0.64
              : 0.92;
        rb.t += rb.speed * rapidsFactor;
        if (rb.t > 1.05) {
          rb.t = -rb.length;
          rb.lane = (Math.random() - 0.5) * 1.58;
        }

        const edgeFade =
          Math.min(1, Math.max(0, (rb.t + rb.length) * 5.5)) *
          Math.min(1, Math.max(0, (1.02 - rb.t) * 4.5));
        const bankFade = Math.max(0.22, 1 - Math.abs(rb.lane) * 0.62);
        const alpha = rb.alpha * edgeFade * bankFade;
        if (alpha <= 0.01) continue;

        const segments = 6;
        const pStart = getRiverPointUV(Math.max(0, rb.t), rb.lane);
        const pEnd = getRiverPointUV(Math.min(1, rb.t + rb.length), rb.lane);
        const grad = rCtx.createLinearGradient(
          uvToX(pStart.u),
          uvToY(pStart.v),
          uvToX(pEnd.u),
          uvToY(pEnd.v),
        );
        grad.addColorStop(0, 'rgba(210, 232, 250, 0)');
        grad.addColorStop(0.45, `rgba(224, 242, 255, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, 'rgba(210, 232, 250, 0)');

        rCtx.strokeStyle = grad;
        rCtx.lineWidth = rb.width * (0.55 + Math.max(0, rb.t) * 0.95) * pxScale;
        rCtx.beginPath();
        for (let s = 0; s <= segments; s += 1) {
          const segT = Math.max(0, Math.min(1, rb.t + (rb.length * s) / segments));
          const sway =
            Math.sin(frame * 0.036 + rb.phase + s * 0.85) * rb.wobble;
          const pt = getRiverPointUV(segT, rb.lane + sway);
          const px = uvToX(pt.u);
          const py = uvToY(pt.v);
          if (s === 0) rCtx.moveTo(px, py);
          else rCtx.lineTo(px, py);
        }
        rCtx.stroke();
      }

      // 2. Soft white cascading stream foams moving along the upper & mid-river rapids
      for (let i = 0; i < foams.length; i += 1) {
        const fm = foams[i];
        const cascadeBoost = fm.t > 0.26 && fm.t < 0.68 ? 1.48 : 0.96;
        fm.t += fm.speed * cascadeBoost;
        if (fm.t > 0.80) {
          fm.t = Math.random() * 0.08;
          fm.lane = (Math.random() - 0.5) * 1.48;
        }

        const ptA = getRiverPointUV(fm.t, fm.lane);
        const ptB = getRiverPointUV(Math.min(1, fm.t + 0.018), fm.lane);
        const xA = uvToX(ptA.u);
        const yA = uvToY(ptA.v);
        const angle = Math.atan2(uvToY(ptB.v) - yA, uvToX(ptB.u) - xA);

        const persp = 0.35 + fm.t * 1.15;
        const pulse = 0.65 + 0.35 * Math.sin(frame * 0.055 + fm.phase);
        const rapidsEnvelope =
          Math.min(1, fm.t * 6.5) * Math.min(1, Math.max(0, (0.80 - fm.t) * 5.0));
        const a = fm.alpha * pulse * rapidsEnvelope;
        if (a <= 0.01) continue;

        const rx = fm.rx * persp * pxScale;
        const ry = fm.ry * persp * pxScale;

        rCtx.save();
        rCtx.translate(xA, yA);
        rCtx.rotate(angle);
        const fGrad = rCtx.createRadialGradient(0, 0, 0, 0, 0, Math.max(2, rx));
        fGrad.addColorStop(0, `rgba(246, 251, 255, ${a.toFixed(3)})`);
        fGrad.addColorStop(0.55, `rgba(218, 236, 252, ${(a * 0.52).toFixed(3)})`);
        fGrad.addColorStop(1, 'rgba(218, 236, 252, 0)');
        rCtx.fillStyle = fGrad;
        rCtx.scale(1, Math.max(0.24, ry / Math.max(1, rx)));
        rCtx.beginPath();
        rCtx.arc(0, 0, Math.max(2, rx), 0, Math.PI * 2);
        rCtx.fill();
        rCtx.restore();
      }

      // 3. Cascading whitewater foam, rushing split-currents & spray mist over CENTER & SIDE ROCKS
      for (let i = 0; i < ROCK_CASCADE_NODES.length; i += 1) {
        const rock = ROCK_CASCADE_NODES[i];
        const rxCenter = uvToX(rock.u);
        const ryCenter = uvToY(rock.v);
        const s = rock.scale * pxScale;
        const cycle = (frame * 0.022 + rock.phase) % 1;
        const cycle2 = (frame * 0.022 + rock.phase + 0.5) % 1;

        rCtx.save();
        rCtx.translate(rxCenter, ryCenter);
        rCtx.rotate(rock.flowAngle);

        // Two alternating foam waves washing over & splitting around the stone
        for (let w = 0; w < 2; w += 1) {
          const prog = w === 0 ? cycle : cycle2;
          const waveAlpha = Math.sin(prog * Math.PI) * 0.34;
          if (waveAlpha <= 0.01) continue;

          const shiftX = (-14 + prog * 34) * s;
          const spreadY = (7 + prog * 10) * s;

          // Left & right split-current foam arms wrapping past the boulder
          rCtx.strokeStyle = `rgba(242, 249, 255, ${waveAlpha.toFixed(3)})`;
          rCtx.lineWidth = (2.1 - prog * 0.8) * s;
          rCtx.beginPath();
          rCtx.moveTo(shiftX - 10 * s, 0);
          rCtx.quadraticCurveTo(shiftX + 2 * s, -spreadY, shiftX + 16 * s, -spreadY * 0.72);
          rCtx.moveTo(shiftX - 10 * s, 0);
          rCtx.quadraticCurveTo(shiftX + 2 * s, spreadY, shiftX + 16 * s, spreadY * 0.72);
          rCtx.stroke();

          // Soft foaming crest washing directly across the rock shoulder
          const crestGrad = rCtx.createRadialGradient(
            shiftX,
            0,
            0,
            shiftX,
            0,
            Math.max(2, 11 * s),
          );
          crestGrad.addColorStop(0, `rgba(248, 252, 255, ${(waveAlpha * 0.92).toFixed(3)})`);
          crestGrad.addColorStop(0.6, `rgba(222, 240, 255, ${(waveAlpha * 0.42).toFixed(3)})`);
          crestGrad.addColorStop(1, 'rgba(222, 240, 255, 0)');
          rCtx.fillStyle = crestGrad;
          rCtx.beginPath();
          rCtx.ellipse(shiftX, 0, Math.max(2, 11 * s), Math.max(1.5, 5.5 * s), 0, 0, Math.PI * 2);
          rCtx.fill();
        }

        // Gentle rising spray mist hovering above the major rushing boulders
        if (rock.hasMist) {
          const mistPulse = 0.55 + 0.45 * Math.sin(frame * 0.03 + rock.phase * 1.9);
          const mistDrift = Math.sin(frame * 0.02 + rock.phase) * 4 * s;
          const mistR = 19 * s;
          const mGrad = rCtx.createRadialGradient(
            4 * s + mistDrift,
            -3 * s,
            0,
            4 * s + mistDrift,
            -3 * s,
            Math.max(3, mistR),
          );
          mGrad.addColorStop(0, `rgba(232, 244, 255, ${(0.14 * mistPulse).toFixed(3)})`);
          mGrad.addColorStop(0.55, `rgba(216, 235, 252, ${(0.06 * mistPulse).toFixed(3)})`);
          mGrad.addColorStop(1, 'rgba(216, 235, 252, 0)');
          rCtx.fillStyle = mGrad;
          rCtx.beginPath();
          rCtx.arc(4 * s + mistDrift, -3 * s, Math.max(3, mistR), 0, Math.PI * 2);
          rCtx.fill();
        }

        rCtx.restore();
      }

      // 4. Gentle horizontal shimmering ripples in the calm lower pool beneath the Buddha's rock
      for (let k = 0; k < 8; k += 1) {
        const poolV = 0.875 + (k / 8) * 0.105;
        const {uL, uR} = sampleRiverBanks(poolV);
        const span = uR - uL;
        const waveShift = ((frame * 0.00055 + k * 0.19) % 1) * 0.6;
        const cx = uvToX(uL + (0.18 + waveShift) * span);
        const cy = uvToY(poolV + Math.sin(frame * 0.025 + k * 1.4) * 0.003);
        const rw = (18 + k * 4.5) * pxScale;
        const pulse = 0.5 + 0.5 * Math.sin(frame * 0.032 + k * 1.7);
        const alpha = (0.08 + pulse * 0.11) * (1 - waveShift * 0.7);

        rCtx.strokeStyle = `rgba(214, 234, 252, ${alpha.toFixed(3)})`;
        rCtx.lineWidth = 1.1;
        rCtx.beginPath();
        rCtx.moveTo(cx - rw, cy);
        rCtx.quadraticCurveTo(
          cx,
          cy + Math.sin(frame * 0.04 + k) * 2.2,
          cx + rw,
          cy,
        );
        rCtx.stroke();
      }

      // 5. Shimmering golden-silver sunlight glints dancing across moving ripples & foam
      for (let i = 0; i < glints.length; i += 1) {
        const gl = glints[i];
        gl.t += gl.speed;
        if (gl.t > 0.96) {
          gl.t = 0.03 + Math.random() * 0.12;
          gl.lane = (Math.random() - 0.5) * 1.42;
        }

        const twinkle = Math.pow(
          Math.max(0, Math.sin(frame * gl.twinkleFreq + gl.phase)),
          3,
        );
        if (twinkle <= 0.06) continue;

        const pt = getRiverPointUV(gl.t, gl.lane);
        const gx = uvToX(pt.u);
        const gy = uvToY(pt.v);
        const persp = 0.5 + gl.t * 0.85;
        const gSize = gl.size * persp * pxScale;
        const alpha = twinkle * (gl.warm ? 0.44 : 0.38);

        const coreColor = gl.warm
          ? `rgba(255, 241, 194, ${alpha.toFixed(3)})`
          : `rgba(232, 246, 255, ${alpha.toFixed(3)})`;
        const haloColor = gl.warm
          ? `rgba(245, 208, 97, ${(alpha * 0.35).toFixed(3)})`
          : `rgba(205, 232, 255, ${(alpha * 0.3).toFixed(3)})`;

        // Soft sunlit water-reflection shimmer halo
        const gGrad = rCtx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(2, gSize * 2.4));
        gGrad.addColorStop(0, coreColor);
        gGrad.addColorStop(0.45, haloColor);
        gGrad.addColorStop(1, 'rgba(255, 245, 210, 0)');
        rCtx.fillStyle = gGrad;
        rCtx.beginPath();
        rCtx.ellipse(gx, gy, Math.max(2, gSize * 2.6), Math.max(1, gSize * 1.05), 0, 0, Math.PI * 2);
        rCtx.fill();

        // Crisp twinkling water star-glint lines
        rCtx.strokeStyle = coreColor;
        rCtx.lineWidth = 0.75;
        rCtx.beginPath();
        rCtx.moveTo(gx - gSize * 1.7, gy);
        rCtx.lineTo(gx + gSize * 1.7, gy);
        rCtx.moveTo(gx, gy - gSize * 0.95);
        rCtx.lineTo(gx, gy + gSize * 0.95);
        rCtx.stroke();
      }

      // 6. Concentric micro-ripples (raindrops + fish entry/exit splashes) on the river surface
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.radius += rp.speed;
        rp.v += 0.00022;
        if (rp.radius >= rp.maxRadius || rp.v >= RIVER_V_MAX) {
          if (rp.reusable) {
            ripples[i] = spawnRipple();
          } else {
            ripples.splice(i, 1);
          }
          continue;
        }

        const progress = rp.radius / rp.maxRadius;
        const fade = Math.sin(progress * Math.PI);
        const alpha = rp.alpha * fade;
        if (alpha <= 0.01) continue;

        const rx = rp.radius * pxScale;
        const ry = rx * 0.34;
        const px = uvToX(rp.u);
        const py = uvToY(rp.v);

        rCtx.strokeStyle = `rgba(225, 242, 255, ${alpha.toFixed(3)})`;
        rCtx.lineWidth = rp.reusable ? 0.85 : 1.05;
        rCtx.beginPath();
        rCtx.ellipse(px, py, Math.max(0.8, rx), Math.max(0.3, ry), 0, 0, Math.PI * 2);
        rCtx.stroke();

        if (rp.doubleRing && progress > 0.26) {
          const innerRx = rx * 0.58;
          const innerRy = ry * 0.58;
          rCtx.strokeStyle = `rgba(225, 242, 255, ${(alpha * 0.62).toFixed(3)})`;
          rCtx.lineWidth = 0.65;
          rCtx.beginPath();
          rCtx.ellipse(
            px,
            py,
            Math.max(0.6, innerRx),
            Math.max(0.25, innerRy),
            0,
            0,
            Math.PI * 2,
          );
          rCtx.stroke();
        }
      }

      rCtx.restore();

      // ================================================================
      // A2. NATURAL LEAPING SILVER-GOLD RIVER FISH & SPLASH DROPLETS
      // (Rendered outside river clip so parabolic arc rises cleanly above water)
      // ================================================================
      if (!fish.active && frame >= fish.nextSpawnFrame) {
        triggerFishLeap(frame);
      }

      if (fish.active) {
        fish.progress += fish.speed;
        const p = fish.progress;

        const curU = fish.startU + (fish.endU - fish.startU) * p;
        const baseV = fish.startV + (fish.endV - fish.startV) * p;
        const liftV = 4 * fish.arcHeight * p * (1 - p);
        const fx = uvToX(curU);
        const fy = uvToY(baseV - liftV);

        // Emergence splash when fish breaks water surface
        if (!fish.splashedOut && p >= 0.04) {
          fish.splashedOut = true;
          spawnFishSplash(
            fish.startU,
            fish.startV,
            uvToX(fish.startU),
            uvToY(fish.startV),
            pxScale,
            0.85,
          );
        }

        // Re-entry splash when fish plunges back into river
        if (!fish.splashedIn && p >= 0.94) {
          fish.splashedIn = true;
          spawnFishSplash(
            fish.endU,
            fish.endV,
            uvToX(fish.endU),
            uvToY(fish.endV),
            pxScale,
            1.15,
          );
        }

        if (p < 1) {
          // Compute exact trajectory tangent angle so fish arcs head-first naturally
          const nextP = Math.min(1, p + 0.02);
          const nextU = fish.startU + (fish.endU - fish.startU) * nextP;
          const nextBaseV = fish.startV + (fish.endV - fish.startV) * nextP;
          const nextLiftV = 4 * fish.arcHeight * nextP * (1 - nextP);
          const angle = Math.atan2(
            uvToY(nextBaseV - nextLiftV) - fy,
            uvToX(nextU) - fx,
          );

          // Fade cleanly as head breaks out & tail slips back beneath surface
          const surfaceFade =
            Math.min(1, p * 7.5) * Math.min(1, (1 - p) * 7.5);
          const fLen = fish.size * pxScale;
          const fHalfH = fLen * 0.24;
          const tailWag = Math.sin(p * Math.PI * 5) * fHalfH * 0.45;

          rCtx.save();
          rCtx.translate(fx, fy);
          rCtx.rotate(angle);
          rCtx.globalAlpha = surfaceFade * 0.88;

          // Silver-gold tapered body
          const bodyGrad = rCtx.createLinearGradient(0, -fHalfH, 0, fHalfH);
          bodyGrad.addColorStop(0, '#D4B464'); // warm golden-olive back
          bodyGrad.addColorStop(0.45, '#F5ECD4'); // bright silver-champagne flank
          bodyGrad.addColorStop(1, '#CBD8E6'); // soft silver belly

          rCtx.fillStyle = bodyGrad;
          rCtx.beginPath();
          rCtx.moveTo(fLen * 0.55, 0); // sleek nose
          rCtx.quadraticCurveTo(fLen * 0.1, -fHalfH * 1.15, -fLen * 0.48, 0);
          rCtx.quadraticCurveTo(fLen * 0.1, fHalfH * 1.05, fLen * 0.55, 0);
          rCtx.closePath();
          rCtx.fill();

          // Delicate forked tail fin with mid-air flick
          rCtx.fillStyle = 'rgba(232, 224, 198, 0.78)';
          rCtx.beginPath();
          rCtx.moveTo(-fLen * 0.44, 0);
          rCtx.lineTo(-fLen * 0.78, -fHalfH * 0.95 + tailWag);
          rCtx.lineTo(-fLen * 0.64, tailWag * 0.4);
          rCtx.lineTo(-fLen * 0.78, fHalfH * 0.95 + tailWag);
          rCtx.closePath();
          rCtx.fill();

          // Small sunlit specular glint along fish flank
          rCtx.fillStyle = 'rgba(255, 250, 230, 0.85)';
          rCtx.beginPath();
          rCtx.ellipse(fLen * 0.12, -fHalfH * 0.18, fLen * 0.2, fHalfH * 0.24, 0, 0, Math.PI * 2);
          rCtx.fill();

          rCtx.restore();
        } else {
          fish.active = false;
        }
      }

      // Render glistening splash water droplets under gentle gravity
      for (let i = splashDroplets.length - 1; i >= 0; i -= 1) {
        const sd = splashDroplets[i];
        sd.life += 1;
        if (sd.life >= sd.maxLife) {
          splashDroplets.splice(i, 1);
          continue;
        }
        sd.x += sd.vx;
        sd.y += sd.vy;
        sd.vy += 0.085; // natural gravity arc

        const alpha = (1 - sd.life / sd.maxLife) * 0.65;
        rCtx.fillStyle = `rgba(236, 247, 255, ${alpha.toFixed(3)})`;
        rCtx.beginPath();
        rCtx.arc(sd.x, sd.y, sd.radius, 0, Math.PI * 2);
        rCtx.fill();
      }

      // ================================================================
      // B. ATMOSPHERIC MONSOON RAIN DRIZZLE & DRIFTING BLOSSOM PETALS
      // ================================================================
      ctx.clearRect(0, 0, width, height);

      // 1. Fine slanted monsoon rain drizzle spanning full 100vh viewport
      ctx.lineCap = 'round';
      for (let i = 0; i < drops.length; i += 1) {
        const d = drops[i];
        const dx = -d.len * 0.22; // gentle ~12-degree rain slant
        ctx.strokeStyle = `rgba(218, 234, 255, ${d.opacity.toFixed(3)})`;
        ctx.lineWidth = d.width;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + dx, d.y + d.len);
        ctx.stroke();

        d.x -= d.speed * 0.22;
        d.y += d.speed;
        if (d.y > height + 16 || d.x < -30) {
          d.x = Math.random() * (width + 90);
          d.y = -12 - Math.random() * 28;
        }
      }

      // 2. Occasional drifting yellow-orange blossom petals
      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.y += p.speedY;
        p.x += Math.sin(frame * p.swayFreq + p.phase) * p.swayAmp - 0.14;
        p.rot += p.rotSpeed;

        if (p.y > height + 14) {
          p.y = -10 - Math.random() * 35;
          p.x = Math.random() * width;
        }
        if (p.x < -14) p.x = width + 10;
        if (p.x > width + 14) p.x = -10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      className={`${
        isSplash
          ? 'absolute inset-0 overflow-hidden pointer-events-none select-none z-0'
          : 'ambient-valley-layer fixed inset-0 overflow-hidden pointer-events-none select-none z-0'
      }`}
      aria-hidden="true"
    >
      {/* Photorealistic Living Monk, Giant Blossoming Tree, Rushing River, Spotted Deer & Misty Hills */}
      <img
        ref={imgRef}
        src={ambientValleyImg}
        alt=""
        decoding="async"
        className={`w-full h-full object-cover object-center opacity-100 scale-[1.01] ${
          isSplash
            ? 'brightness-[0.98] saturate-[1.02]'
            : 'brightness-[0.82] saturate-[0.88]'
        }`}
      />

      {/* Synchronized Live-Flowing Mountain River Waves, Cascading Foams & Raindrop Micro-Ripples */}
      <canvas
        ref={riverCanvasRef}
        className="absolute inset-0 w-full h-full z-[1] pointer-events-none"
      />

      {/* Matte Navy Vignette Scrim: 22% Light Vignette on Splash (80% Vivid Clarity) vs 32% on Main App */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          backgroundColor: isSplash
            ? 'rgba(7, 24, 43, 0.22)'
            : 'rgba(7, 24, 43, 0.32)',
        }}
      />

      {/* Gentle Atmospheric Edge Balance */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background: isSplash
            ? 'linear-gradient(180deg, rgba(7, 24, 43, 0.28) 0%, rgba(7, 24, 43, 0.04) 22%, rgba(7, 24, 43, 0.04) 76%, rgba(7, 24, 43, 0.42) 100%)'
            : 'linear-gradient(180deg, rgba(7, 25, 45, 0.18) 0%, rgba(7, 25, 45, 0.02) 14%, rgba(7, 25, 45, 0.02) 86%, rgba(7, 25, 45, 0.22) 100%)',
        }}
      />

      {/* Slow-Drifting Layered White Mountain Mist Ribbons */}
      <div className="ambient-mist-band ambient-mist-1 z-[3]" />
      <div className="ambient-mist-band ambient-mist-2 z-[3]" />

      {/* Live 60fps Slanted Rain Drizzle & Drifting Yellow Blossom Petals */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-[4] pointer-events-none"
      />
    </div>
  );
};
