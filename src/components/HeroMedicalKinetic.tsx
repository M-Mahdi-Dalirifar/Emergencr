import { useEffect, useRef, type RefObject } from 'react';

export type SignalKind = 'ecg' | 'eeg';

export type EcgLeadProfile = 'leadII' | 'leadV2' | 'leadIII' | 'leadI';

export interface BiosignalConfig {
  /** Number of layered biosignal strips across top, middle, and bottom (5–7 recommended) */
  trackCount: number;
  /** Fraction of tracks rendered as ECG vs EEG (0.0 – 1.0) */
  ecgRatio: number;
  /** Global horizontal sweep/scroll speed multiplier */
  speed: number;
  /** Pointer interaction strength (0 = disabled, 1 = full subtle medical boost) */
  cursorInfluence: number;
  /** Interaction halo radius in CSS pixels */
  cursorRadius: number;
  /** Extra safe-zone padding around text/CTA/navbar bounding boxes (px) */
  safeZonePadding: number;
  /** Signal amplitude factor inside text-safe zones (0.15 = 15% of normal) */
  safeAmpAttenuation: number;
  /** Minimum opacity multiplier inside core of text-safe zones */
  safeOpacityMin: number;
  /** Feather distance outside padded safe boxes for smooth transition (px) */
  safeFeatherPx: number;
  /** Show ultra-faint clinical lead codes on far edges on wide desktops */
  showEdgeLeadLabels: boolean;
}

/**
 * Editable configuration constants for the hero medical biosignal canvas.
 * Adjust track count, ECG-to-EEG ratio, speed, and cursor influence here
 * or pass partial overrides via the `config` prop.
 */
export const DEFAULT_BIOSIGNAL_CONFIG: BiosignalConfig = {
  trackCount: 6,
  ecgRatio: 0.5,
  speed: 1.0,
  cursorInfluence: 1.0,
  cursorRadius: 160,
  safeZonePadding: 26,
  safeAmpAttenuation: 0.16,
  safeOpacityMin: 0.12,
  safeFeatherPx: 54,
  showEdgeLeadLabels: true,
};

interface SafeRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface TrackSpec {
  id: string;
  kind: SignalKind;
  leadLabel: string;
  yRatio: number;
  color: string;
  lineWidth: number;
  baseOpacity: number;
  amplitudePx: number;
  scrollSpeedPx: number;
  sweepSpeedPx: number;
  sweepOffset: number;
  phaseOffset: number;
  seed: number;
  ecgLead?: EcgLeadProfile;
  cyclePx?: number;
  eegFreqScale?: number;
}

const BRAND_PALETTE = {
  terracotta: '#E05A36',
  teal: '#4A8B8C',
  slate: '#4A453F',
} as const;

const TRACK_Y_LAYOUTS: Record<number, number[]> = {
  5: [0.095, 0.21, 0.495, 0.80, 0.905],
  6: [0.085, 0.185, 0.415, 0.585, 0.815, 0.915],
  7: [0.075, 0.16, 0.34, 0.50, 0.675, 0.825, 0.92],
};

function getTrackYRatios(count: number): number[] {
  const clamped = Math.max(3, Math.min(9, Math.round(count)));
  if (TRACK_Y_LAYOUTS[clamped]) {
    return TRACK_Y_LAYOUTS[clamped];
  }
  return Array.from({ length: clamped }, (_, i) => {
    const t = clamped === 1 ? 0.5 : i / (clamped - 1);
    return 0.08 + t * 0.84;
  });
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Deterministic lightweight pseudo-random hash in [-1, 1] */
function hashSigned(n: number): number {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return (s - Math.floor(s)) * 2 - 1;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbaFromRgb(rgb: { r: number; g: number; b: number }, alpha: number): string {
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${clamp(alpha, 0, 1).toFixed(3)})`;
}

function buildTracks(config: BiosignalConfig): TrackSpec[] {
  const yRatios = getTrackYRatios(config.trackCount);
  const total = yRatios.length;
  const targetEcgCount = clamp(Math.round(total * config.ecgRatio), 0, total);

  // Distribute ECG and EEG strips evenly so top, middle, and bottom each have authentic variety.
  const kinds: SignalKind[] = new Array(total).fill('eeg');
  if (targetEcgCount === total) {
    kinds.fill('ecg');
  } else if (targetEcgCount > 0) {
    // Place ECG tracks starting at outer/lower anchor slots so top & bottom always look vivid.
    const preferredOrder = [0, total - 1, Math.floor(total / 2), total - 2, 1, 2, 3];
    let assigned = 0;
    for (const idx of preferredOrder) {
      if (idx >= 0 && idx < total && kinds[idx] !== 'ecg' && assigned < targetEcgCount) {
        kinds[idx] = 'ecg';
        assigned++;
      }
    }
    for (let i = 0; i < total && assigned < targetEcgCount; i++) {
      if (kinds[i] !== 'ecg') {
        kinds[i] = 'ecg';
        assigned++;
      }
    }
  }

  const ecgLeads: EcgLeadProfile[] = ['leadII', 'leadV2', 'leadI', 'leadIII'];
  const ecgLabels = ['ECG · II', 'ECG · V2', 'ECG · I', 'ECG · III'];
  const eegLabels = ['EEG · α/β', 'EEG · C3', 'EEG · θ/α', 'EEG · O1'];
  const paletteCycle = [
    BRAND_PALETTE.terracotta,
    BRAND_PALETTE.teal,
    BRAND_PALETTE.slate,
  ];

  let ecgIdx = 0;
  let eegIdx = 0;

  return yRatios.map((yRatio, i) => {
    const kind = kinds[i];
    const isOuter = yRatio < 0.22 || yRatio > 0.78;
    const color =
      kind === 'ecg'
        ? i === 0 || i === total - 1
          ? BRAND_PALETTE.terracotta
          : paletteCycle[i % paletteCycle.length]
        : i % 2 === 1
          ? BRAND_PALETTE.teal
          : BRAND_PALETTE.slate;

    if (kind === 'ecg') {
      const lead = ecgLeads[ecgIdx % ecgLeads.length];
      const leadLabel = ecgLabels[ecgIdx % ecgLabels.length];
      ecgIdx++;

      const lineWidth = isOuter ? (i === 0 ? 1.75 : 1.55) : 1.2;
      const baseOpacity = isOuter ? (i === 0 ? 0.5 : 0.44) : 0.24;
      const amplitudePx = isOuter ? 24 : 18;
      const cyclePx = isOuter ? 290 + (ecgIdx % 2) * 36 : 335 + (ecgIdx % 2) * 28;

      return {
        id: `ecg-${i}`,
        kind: 'ecg',
        leadLabel,
        yRatio,
        color,
        lineWidth,
        baseOpacity,
        amplitudePx,
        scrollSpeedPx: (isOuter ? 26 : 19) + ecgIdx * 2.5,
        sweepSpeedPx: (isOuter ? 102 : 76) + ecgIdx * 9,
        sweepOffset: (i * 0.29 + 0.12) % 1,
        phaseOffset: i * 112.4,
        seed: 10.7 + i * 7.31,
        ecgLead: lead,
        cyclePx,
      };
    }

    const leadLabel = eegLabels[eegIdx % eegLabels.length];
    eegIdx++;
    const lineWidth = isOuter ? 1.28 : 1.05;
    const baseOpacity = isOuter ? 0.38 : 0.2;
    const amplitudePx = isOuter ? 11.5 : 9.2;

    return {
      id: `eeg-${i}`,
      kind: 'eeg',
      leadLabel,
      yRatio,
      color,
      lineWidth,
      baseOpacity,
      amplitudePx,
      scrollSpeedPx: (isOuter ? 32 : 23) + eegIdx * 3.1,
      sweepSpeedPx: (isOuter ? 84 : 62) + eegIdx * 7,
      sweepOffset: (i * 0.41 + 0.37) % 1,
      phaseOffset: i * 87.2,
      seed: 42.1 + i * 11.73,
      eegFreqScale: 0.92 + (eegIdx % 3) * 0.11,
    };
  });
}

function gaussian(x: number, mu: number, sigma: number): number {
  const d = (x - mu) / sigma;
  return Math.exp(-0.5 * d * d);
}

/**
 * Authentic P-QRS-T cardiac complex generator.
 * Produces normalized deflection around isoelectric baseline (0),
 * with crisp narrow QRS complex, realistic ST bridge, and asymmetric T-wave.
 */
function sampleEcgCycle(
  u: number,
  beatIndex: number,
  lead: EcgLeadProfile,
  seed: number
): number {
  // Subtle physiological beat-to-beat amplitude jitter (respiratory modulation)
  const respMod = 1 + 0.045 * Math.sin(beatIndex * 0.85 + seed);
  const microJitter = 1 + 0.03 * hashSigned(beatIndex + seed * 3.1);
  const scale = respMod * microJitter;

  // Profile gains for different authentic ECG leads
  let pAmp = 0.135;
  let qAmp = -0.115;
  let rAmp = 1.0;
  let sAmp = -0.27;
  let stOffset = 0.02;
  let tAmp = 0.27;
  let uAmp = 0.038;

  if (lead === 'leadV2') {
    pAmp = 0.095;
    qAmp = -0.04;
    rAmp = 0.62;
    sAmp = -0.78;
    stOffset = 0.035;
    tAmp = 0.24;
    uAmp = 0.025;
  } else if (lead === 'leadI') {
    pAmp = 0.11;
    qAmp = -0.075;
    rAmp = 0.82;
    sAmp = -0.16;
    stOffset = 0.015;
    tAmp = 0.21;
    uAmp = 0.022;
  } else if (lead === 'leadIII') {
    pAmp = 0.085;
    qAmp = -0.13;
    rAmp = 0.72;
    sAmp = -0.22;
    stOffset = -0.01;
    tAmp = 0.16;
    uAmp = 0.018;
  }

  // P wave (atrial depolarization)
  const p = pAmp * gaussian(u, 0.155, 0.025);

  // Sharp ventricular depolarization complex (Q-R-S)
  const q = qAmp * gaussian(u, 0.288, 0.0072);
  const r = rAmp * gaussian(u, 0.308, 0.0086);
  const s = sAmp * gaussian(u, 0.331, 0.0102);

  // Slight J-point / ST segment shelf
  const st = stOffset * smoothstep(0.34, 0.365, u) * (1 - smoothstep(0.415, 0.46, u));

  // Asymmetric T wave (gradual upslope, slightly steeper downslope)
  const tSigma = u < 0.495 ? 0.044 : 0.032;
  const t = tAmp * gaussian(u, 0.495, tSigma);

  // Faint U wave (late ventricular repolarization)
  const uWave = uAmp * gaussian(u, 0.625, 0.024);

  return (p + q + r + s + st + t + uWave) * scale;
}

/**
 * Sample ECG trace at continuous position `posPx`, incorporating subtle
 * physiological heart-rate variability (HRV) and gentle baseline respiratory wander.
 */
function sampleEcgTrack(
  posPx: number,
  track: TrackSpec,
  timeSec: number
): number {
  const cyclePx = track.cyclePx ?? 310;
  const rawBeat = posPx / cyclePx;
  const beatIndex = Math.floor(rawBeat);
  let u = rawBeat - beatIndex;

  // Mild beat-to-beat PR/RR shift without discontinuities (clamped inside flat TP segment)
  const rrShift = 0.018 * hashSigned(beatIndex * 1.9 + track.seed);
  u = clamp(u + rrShift * smoothstep(0.02, 0.1, u) * (1 - smoothstep(0.9, 0.98, u)), 0, 1);

  const complex = sampleEcgCycle(u, beatIndex, track.ecgLead ?? 'leadII', track.seed);

  // Extremely faint respiratory baseline wander (~0.25 Hz)
  const baselineWander =
    0.045 * Math.sin(posPx * 0.0042 + timeSec * 0.55 + track.seed) +
    0.018 * Math.sin(posPx * 0.011 - timeSec * 0.32 + track.seed * 1.7);

  // Tiny clinical instrumentation micro-texture (keeps flatlines alive, not sterile)
  const sensorFloor =
    0.012 * Math.sin(posPx * 0.37 + track.seed * 2.1) +
    0.008 * Math.sin(posPx * 0.83 - timeSec * 3.2);

  return complex + baselineWander + sensorFloor;
}

/**
 * Authentic EEG cortical rhythm generator combining theta (4–7 Hz),
 * alpha (8–12 Hz spindle envelopes), beta (14–26 Hz), and localized
 * organic micro-bursts so it never looks like a generic sine wave.
 */
function sampleEegTrack(
  posPx: number,
  track: TrackSpec,
  timeSec: number
): number {
  const s = track.seed;
  const f = track.eegFreqScale ?? 1;
  // Convert horizontal coordinate into seconds of EEG paper (~120 px/sec clinical scale)
  const t = (posPx / 120) * f;

  // Slow waxing/waning spindle envelopes (classic alpha/beta amplitude modulation)
  const alphaEnv =
    0.42 +
    0.34 * Math.sin(t * 1.18 + s * 0.7) +
    0.24 * Math.sin(t * 0.43 - timeSec * 0.35 + s * 1.9);
  const betaEnv =
    0.35 +
    0.3 * Math.sin(t * 1.91 + timeSec * 0.45 + s * 2.3) +
    0.2 * Math.cos(t * 0.77 + s * 0.4);

  // Theta band (4–7 Hz incommensurate components)
  const theta =
    0.27 * Math.sin(t * 2 * Math.PI * 4.4 + s) +
    0.19 * Math.sin(t * 2 * Math.PI * 5.9 + s * 1.37 - timeSec * 0.18) +
    0.12 * Math.sin(t * 2 * Math.PI * 6.8 + s * 2.11);

  // Alpha band (8–12.5 Hz dominant posterior rhythm)
  const alpha =
    alphaEnv *
    (0.38 * Math.sin(t * 2 * Math.PI * 9.3 + s * 0.8) +
      0.24 * Math.sin(t * 2 * Math.PI * 10.7 + s * 1.6 + timeSec * 0.22) +
      0.14 * Math.sin(t * 2 * Math.PI * 12.1 + s * 2.9));

  // Beta band (14–25 Hz fast cortical rhythm)
  const beta =
    betaEnv *
    (0.16 * Math.sin(t * 2 * Math.PI * 15.6 + s * 3.1) +
      0.11 * Math.sin(t * 2 * Math.PI * 19.4 + s * 1.2 - timeSec * 0.3) +
      0.08 * Math.sin(t * 2 * Math.PI * 23.8 + s * 4.3));

  // Occasional localized high-frequency micro-burst (spindle/mu-like packet)
  const burstWindow = 3.6;
  const burstCell = Math.floor(t / burstWindow);
  const burstChance = hashSigned(burstCell + s * 5.7);
  let burst = 0;
  if (burstChance > 0.28) {
    const localT = t - burstCell * burstWindow;
    const center = 1.45 + 0.55 * hashSigned(burstCell * 2.3 + s);
    const width = 0.24 + 0.08 * Math.abs(hashSigned(burstCell * 1.7 + s));
    const cellFade =
      smoothstep(0, 0.25, localT) * (1 - smoothstep(burstWindow - 0.25, burstWindow, localT));
    const envelope = gaussian(localT, center, width) * cellFade;
    burst =
      envelope *
      0.48 *
      (0.62 * Math.sin(t * 2 * Math.PI * 14.2 + s) +
        0.38 * Math.sin(t * 2 * Math.PI * 18.8 + s * 2.2));
  }

  // Ultra-subtle high-frequency texture so trace feels genuinely sampled
  const microRipple =
    0.055 * Math.sin(t * 2 * Math.PI * 31.3 + s * 5.1) +
    0.035 * Math.cos(t * 2 * Math.PI * 39.7 + s * 0.9);

  return (theta * 0.55 + alpha * 0.72 + beta * 0.75 + burst + microRipple) * 0.92;
}

/**
 * Signed distance from point (x, y) to rectangle (0 inside, >0 outside).
 */
function distanceToRect(x: number, y: number, r: SafeRect): number {
  const dx = Math.max(r.left - x, 0, x - r.right);
  const dy = Math.max(r.top - y, 0, y - r.bottom);
  return Math.hypot(dx, dy);
}

/**
 * Returns a smooth [0, 1] visibility factor:
 * 0 = deep inside a text-safe zone, 1 = completely outside all safe zones.
 */
function getOutsideSafeFactor(
  x: number,
  y: number,
  rects: SafeRect[],
  featherPx: number
): number {
  if (rects.length === 0) return 1;
  let minOutside = 1;
  for (let i = 0; i < rects.length; i++) {
    const d = distanceToRect(x, y, rects[i]);
    if (d <= 0) {
      return 0;
    }
    if (d < featherPx) {
      const f = smoothstep(0, featherPx, d);
      if (f < minOutside) minOutside = f;
    }
  }
  return minOutside;
}

export interface HeroMedicalKineticProps {
  /** Optional partial overrides for biosignal config constants */
  config?: Partial<BiosignalConfig>;
  /** Refs to elements whose bounding boxes should be protected from waveform peaks */
  safeZoneRefs?: Array<RefObject<HTMLElement | null>>;
}

/**
 * Interactive HTML5 Canvas medical biosignal background layer.
 * Renders layered, authentic ECG (P-QRS-T) and EEG (alpha/beta/theta + micro-burst)
 * strips with dynamic text-safe attenuation, real-time sweep heads, and cursor interaction.
 */
export function HeroMedicalKinetic({
  config: configOverride,
  safeZoneRefs = [],
}: HeroMedicalKineticProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const mergedConfig: BiosignalConfig = {
    ...DEFAULT_BIOSIGNAL_CONFIG,
    ...configOverride,
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const tracks = buildTracks(mergedConfig);
    const trackRgbs = tracks.map((t) => hexToRgb(t.color));

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = reducedMotionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let safeRects: SafeRect[] = [];

    // Smoothed cursor coordinates in hero-local space
    const pointer = {
      active: false,
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      strength: 0,
    };

    const measureSafeZones = () => {
      const heroRect = container.getBoundingClientRect();
      const pad = mergedConfig.safeZonePadding;
      const nextRects: SafeRect[] = [];

      // Protect the sticky navbar area if overlapping the hero top
      const headerEl = document.querySelector('header');
      if (headerEl) {
        const hr = headerEl.getBoundingClientRect();
        const relTop = hr.top - heroRect.top;
        const relBottom = hr.bottom - heroRect.top;
        if (relBottom > 0 && relTop < heroRect.height) {
          nextRects.push({
            left: hr.left - heroRect.left - 8,
            top: relTop - 4,
            right: hr.right - heroRect.left + 8,
            bottom: relBottom + 14,
          });
        }
      }

      // Protect all explicit hero content blocks (logo/subtext, headline/description, CTAs)
      for (const ref of safeZoneRefs) {
        const el = ref.current;
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        nextRects.push({
          left: r.left - heroRect.left - pad,
          top: r.top - heroRect.top - pad * 0.85,
          right: r.right - heroRect.left + pad,
          bottom: r.bottom - heroRect.top + pad * 0.85,
        });
      }

      safeRects = nextRects;
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      measureSafeZones();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      const inside = lx >= -40 && lx <= rect.width + 40 && ly >= -40 && ly <= rect.height + 40;
      if (inside) {
        if (!pointer.active) {
          pointer.x = lx;
          pointer.y = ly;
        }
        pointer.active = true;
        pointer.targetX = lx;
        pointer.targetY = ly;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        drawFrame(simTime);
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) {
        drawFrame(simTime);
      }
    });
    resizeObserver.observe(container);
    for (const ref of safeZoneRefs) {
      if (ref.current) resizeObserver.observe(ref.current);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    reducedMotionQuery.addEventListener('change', onReducedMotionChange);

    // Re-measure once fonts finish loading so text bounding boxes are exact
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measureSafeZones();
        if (reducedMotion) {
          drawFrame(simTime);
        }
      });
    }

    const drawMedicalReticle = (
      x: number,
      y: number,
      opacityScale: number
    ) => {
      if (opacityScale <= 0.02) return;
      const radius = 26;
      const outerRadius = mergedConfig.cursorRadius * 0.56;

      // Soft warm radial calibration halo around pointer
      const halo = ctx.createRadialGradient(x, y, 4, x, y, outerRadius);
      halo.addColorStop(0, `rgba(74, 139, 140, ${(0.08 * opacityScale).toFixed(3)})`);
      halo.addColorStop(0.55, `rgba(224, 90, 54, ${(0.03 * opacityScale).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(74, 139, 140, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, outerRadius, 0, Math.PI * 2);
      ctx.fill();

      // Faint dashed outer precision ring
      ctx.save();
      ctx.strokeStyle = `rgba(74, 69, 63, ${(0.2 * opacityScale).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.setLineDash([2.5, 5]);
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Crisp micro-crosshair ticks
      ctx.setLineDash([]);
      ctx.strokeStyle = `rgba(224, 90, 54, ${(0.34 * opacityScale).toFixed(3)})`;
      ctx.lineWidth = 1;
      const tickInner = 7;
      const tickOuter = 13;
      ctx.beginPath();
      ctx.moveTo(x - tickOuter, y);
      ctx.lineTo(x - tickInner, y);
      ctx.moveTo(x + tickInner, y);
      ctx.lineTo(x + tickOuter, y);
      ctx.moveTo(x, y - tickOuter);
      ctx.lineTo(x, y - tickInner);
      ctx.moveTo(x, y + tickInner);
      ctx.lineTo(x, y + tickOuter);
      ctx.stroke();

      // Tiny center calibration dot
      ctx.fillStyle = `rgba(224, 90, 54, ${(0.4 * opacityScale).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const speed = mergedConfig.speed;
      const cursorR = mergedConfig.cursorRadius;
      const cursorInfluence = mergedConfig.cursorInfluence;
      const safeAmp = mergedConfig.safeAmpAttenuation;
      const safeOpMin = mergedConfig.safeOpacityMin;
      const feather = mergedConfig.safeFeatherPx;

      // Step size in CSS px: crisp resolution for QRS spikes while staying lightweight
      const step = width < 640 ? 2.5 : 2;
      const fadeEdge = Math.min(84, width * 0.08);
      const showLabels = mergedConfig.showEdgeLeadLabels && width >= 1100;

      // Slight periodic safe-zone check isn't needed every frame, rects updated via ResizeObserver
      for (let ti = 0; ti < tracks.length; ti++) {
        const track = tracks[ti];
        const rgb = trackRgbs[ti];
        const baseY = height * track.yRatio;

        // Track scroll offset & active monitor sweep head position
        const scrollX = timeSec * track.scrollSpeedPx * speed;
        const sweepTravel = width + 180;
        const sweepX =
          ((timeSec * track.sweepSpeedPx * speed + track.sweepOffset * sweepTravel) %
            sweepTravel) -
          90;

        // 1. Subtle calibration baseline reference
        ctx.save();
        ctx.setLineDash([2, 7]);
        ctx.lineWidth = 0.75;
        ctx.strokeStyle = rgbaFromRgb(rgb, track.baseOpacity * 0.22);
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        ctx.lineTo(width, baseY);
        ctx.stroke();
        ctx.restore();

        // 2. Sample waveform once across canvas width for both base trace & active sweep glow
        const pointCount = Math.ceil(width / step) + 1;
        const xs = new Float32Array(pointCount);
        const ys = new Float32Array(pointCount);
        const opacities = new Float32Array(pointCount);

        let sweepHeadY = baseY;
        let sweepHeadOutside = 0;
        let sweepHeadDist = Infinity;

        for (let pi = 0; pi < pointCount; pi++) {
          const x = Math.min(width, pi * step);
          xs[pi] = x;

          // Edge fade so lines dissolve gracefully into hero boundaries
          const leftFade = smoothstep(0, fadeEdge, x);
          const rightFade = smoothstep(0, fadeEdge, width - x);
          const edgeFade = leftFade * rightFade;

          // Dynamic safe-zone check at baseline height (plus slight vertical envelope)
          const outsideSafe = getOutsideSafeFactor(x, baseY, safeRects, feather);

          // Cursor proximity (lerped)
          let cursorProx = 0;
          if (pointer.strength > 0.005 && cursorInfluence > 0) {
            const dx = x - pointer.x;
            const dy = baseY - pointer.y;
            const d = Math.hypot(dx, dy);
            if (d < cursorR) {
              const t = 1 - d / cursorR;
              cursorProx = t * t * (3 - 2 * t) * pointer.strength * cursorInfluence;
            }
          }

          // Amplitude strictly attenuated inside text-safe zones; gentle responsive lift outside
          const safeAmpFactor = safeAmp + (1 - safeAmp) * outsideSafe;
          const cursorAmpBoost =
            1 + cursorProx * outsideSafe * (track.kind === 'ecg' ? 0.14 : 0.24);
          const finalAmp = track.amplitudePx * safeAmpFactor * cursorAmpBoost;

          const samplePos = x + scrollX + track.phaseOffset;
          const rawVal =
            track.kind === 'ecg'
              ? sampleEcgTrack(samplePos, track, timeSec)
              : sampleEegTrack(samplePos, track, timeSec);

          const y = baseY - rawVal * finalAmp;
          ys[pi] = y;

          // Subtle active monitor sweep persistence behind sweepX
          let sweepBoost = 0;
          if (!reducedMotion) {
            const lag = sweepX - x;
            if (lag >= 0 && lag < 230) {
              const tail = 1 - lag / 230;
              sweepBoost = tail * tail * 0.26 * outsideSafe;
            }
          }

          const safeOpFactor = safeOpMin + (1 - safeOpMin) * outsideSafe;
          const op =
            (track.baseOpacity * safeOpFactor +
              cursorProx * outsideSafe * 0.24 +
              sweepBoost) *
            edgeFade;

          opacities[pi] = clamp(op, 0, 0.72);

          const sd = Math.abs(x - sweepX);
          if (sd < sweepHeadDist) {
            sweepHeadDist = sd;
            sweepHeadY = y;
            sweepHeadOutside = outsideSafe * edgeFade;
          }
        }

        // 3. Draw segmented waveform with smooth local opacity modulation
        // Grouping small chunks keeps draw calls minimal while preserving silky safe-zone fades.
        const chunkSize = 5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = track.lineWidth;

        for (let start = 0; start < pointCount - 1; start += chunkSize) {
          const end = Math.min(pointCount - 1, start + chunkSize);
          const mid = Math.floor((start + end) * 0.5);
          const alpha = opacities[mid];
          if (alpha < 0.012) continue;

          ctx.strokeStyle = rgbaFromRgb(rgb, alpha);
          ctx.beginPath();
          ctx.moveTo(xs[start], ys[start]);
          for (let j = start + 1; j <= end; j++) {
            ctx.lineTo(xs[j], ys[j]);
          }
          ctx.stroke();
        }

        // 4. Localized cursor clarity pass (crisp hairline highlight near pointer outside safe zones)
        if (pointer.strength > 0.02 && cursorInfluence > 0) {
          const dyTrack = Math.abs(baseY - pointer.y);
          if (dyTrack < cursorR) {
            const xMin = Math.max(0, Math.floor((pointer.x - cursorR) / step));
            const xMax = Math.min(pointCount - 1, Math.ceil((pointer.x + cursorR) / step));
            const trackBoost = (1 - dyTrack / cursorR) * pointer.strength * cursorInfluence;
            const outsideCursor = getOutsideSafeFactor(pointer.x, baseY, safeRects, feather);
            const glowAlpha = trackBoost * outsideCursor * 0.16;

            if (glowAlpha > 0.01 && xMax > xMin) {
              ctx.save();
              ctx.lineWidth = track.lineWidth + 1.4;
              ctx.strokeStyle = rgbaFromRgb(rgb, glowAlpha);
              ctx.beginPath();
              ctx.moveTo(xs[xMin], ys[xMin]);
              for (let j = xMin + 1; j <= xMax; j++) {
                ctx.lineTo(xs[j], ys[j]);
              }
              ctx.stroke();
              ctx.restore();
            }
          }
        }

        // 5. Subtle glowing active sweep head (only visible outside text-safe zones)
        if (!reducedMotion && sweepX >= 0 && sweepX <= width && sweepHeadOutside > 0.25) {
          const dotAlpha = Math.min(0.68, (track.baseOpacity + 0.22) * sweepHeadOutside);
          const headGlow = ctx.createRadialGradient(
            sweepX,
            sweepHeadY,
            0.5,
            sweepX,
            sweepHeadY,
            13
          );
          headGlow.addColorStop(0, rgbaFromRgb(rgb, dotAlpha * 0.65));
          headGlow.addColorStop(0.45, rgbaFromRgb(rgb, dotAlpha * 0.18));
          headGlow.addColorStop(1, rgbaFromRgb(rgb, 0));
          ctx.fillStyle = headGlow;
          ctx.beginPath();
          ctx.arc(sweepX, sweepHeadY, 13, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = rgbaFromRgb(rgb, dotAlpha);
          ctx.beginPath();
          ctx.arc(sweepX, sweepHeadY, track.lineWidth > 1.4 ? 2.15 : 1.7, 0, Math.PI * 2);
          ctx.fill();
        }

        // 6. Faint archival clinical lead marker at far left margin (outside safe zones only)
        if (showLabels) {
          const labelX = 18;
          const labelY = baseY - (track.kind === 'ecg' ? 14 : 11);
          const labelSafe = getOutsideSafeFactor(labelX, labelY, safeRects, feather);
          if (labelSafe > 0.45) {
            ctx.save();
            ctx.font = '500 9px "IBM Plex Mono", ui-monospace, monospace';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'bottom';
            ctx.fillStyle = rgbaFromRgb(rgb, 0.34 * labelSafe);
            ctx.fillText(track.leadLabel, labelX, labelY);
            ctx.restore();
          }
        }
      }

      // 7. Faint medical reticle / halo strictly outside text-safe zones
      if (pointer.strength > 0.02 && cursorInfluence > 0 && !reducedMotion) {
        const outsideCursor = getOutsideSafeFactor(
          pointer.x,
          pointer.y,
          safeRects,
          feather * 0.85
        );
        if (outsideCursor > 0.15) {
          drawMedicalReticle(
            pointer.x,
            pointer.y,
            pointer.strength * cursorInfluence * outsideCursor
          );
        }
      }
    };

    let rafId = 0;
    let lastTs = performance.now();
    let simTime = 1.85; // Start mid-waveform with balanced visible QRS complexes

    // Draw initial frame immediately
    drawFrame(simTime);

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      if (!reducedMotion) {
        simTime += dt;

        // Smooth pointer lerping
        const lerpRate = 1 - Math.exp(-dt * 9.5);
        if (pointer.active) {
          pointer.x += (pointer.targetX - pointer.x) * lerpRate;
          pointer.y += (pointer.targetY - pointer.y) * lerpRate;
          pointer.strength += (1 - pointer.strength) * (1 - Math.exp(-dt * 8));
        } else {
          pointer.strength += (0 - pointer.strength) * (1 - Math.exp(-dt * 6));
        }

        drawFrame(simTime);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('pointerleave', onPointerLeave);
      reducedMotionQuery.removeEventListener('change', onReducedMotionChange);
    };
  }, [
    mergedConfig.trackCount,
    mergedConfig.ecgRatio,
    mergedConfig.speed,
    mergedConfig.cursorInfluence,
    mergedConfig.cursorRadius,
    mergedConfig.safeZonePadding,
    mergedConfig.safeAmpAttenuation,
    mergedConfig.safeOpacityMin,
    mergedConfig.safeFeatherPx,
    mergedConfig.showEdgeLeadLabels,
    safeZoneRefs,
  ]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle warm archival medical calibration grid preserved beneath biosignals */}
      <div
        className="absolute inset-0 medical-grid opacity-45"
        style={{
          maskImage:
            'radial-gradient(ellipse 92% 84% at 50% 50%, rgba(0,0,0,0.42) 0%, black 75%, rgba(0,0,0,0.5) 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 92% 84% at 50% 50%, rgba(0,0,0,0.42) 0%, black 75%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      {/* Interactive HTML5 Canvas biosignal layer (ECG & EEG telemetry) */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
