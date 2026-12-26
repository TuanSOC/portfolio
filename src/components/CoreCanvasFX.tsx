import { useEffect, useRef } from 'react';
import type { MotionValue } from 'motion/react';

interface CoreCanvasFXProps {
  progress: MotionValue<number>;
}

interface Packet {
  orbitIdx: number;
  phase: number;
  speed: number;
  size: number;
}

interface ImpactSpark {
  tOffset: number;
  angle: number;
  speed: number;
  size: number;
  hue: number;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(90891);

const TELEMETRY_PACKETS: Packet[] = Array.from({ length: 34 }, (_, i) => ({
  orbitIdx: i % 3,
  phase: rand(),
  speed: 0.22 + rand() * 0.24,
  size: 2.2 + rand() * 2.4,
}));

// Deflected kinetic sparks spraying backward/outward off the upper-left shield impact zone
const IMPACT_SPARKS: ImpactSpark[] = Array.from({ length: 42 }, () => ({
  tOffset: rand(),
  angle: -Math.PI * 0.92 + (rand() - 0.5) * 2.1,
  speed: 75 + rand() * 190,
  size: 1.6 + rand() * 2.8,
  hue: 16 + rand() * 28,
}));

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/**
 * 120fps scroll-scrubbed <canvas> FX synchronized to the 5-stage 3D Aegis Shield:
 * - Stage 1 (0.14–0.44): Orbital Kafka/Loki optical telemetry streams
 * - Stage 2 (0.41–0.64): High-energy molten amber-crimson Intrusion Laser Beam striking the
 *   exact upper-left impact starburst of aegis-impact.webp + live kinetic ricochet sparks + AI scan ring
 * - Stage 3 (0.64–0.86): Rotating emerald/sapphire Zero-Exposure hex defense barrier rings
 */
export function CoreCanvasFX({ progress }: CoreCanvasFXProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;

    const draw = (now: number) => {
      const p = progress.get();
      ctx.clearRect(0, 0, width, height);

      if (p < 0.995) {
        const t = now * 0.001;
        const cx = width * 0.5;
        const cy = height * 0.5;
        const vmin = Math.min(width, height);
        const unit = vmin / 900;
        const shieldSize = Math.max(270, Math.min(500, vmin * 0.48));

        // ── STAGE 1 (0.14 → 0.44): Orbital Kafka/Loki Optical Telemetry Streams ──
        if (p >= 0.14 && p <= 0.45) {
          const env =
            clamp01((p - 0.14) / 0.08) * (1 - clamp01((p - 0.37) / 0.08));
          if (env > 0.02) {
            const orbits = [
              { rx: 245 * unit, ry: 88 * unit, tilt: -0.24 },
              { rx: 275 * unit, ry: 96 * unit, tilt: 0.22 },
              { rx: 215 * unit, ry: 74 * unit, tilt: 0.02 },
            ];

            ctx.save();
            for (const o of orbits) {
              ctx.save();
              ctx.translate(cx, cy);
              ctx.rotate(o.tilt);
              ctx.strokeStyle = `rgba(96, 165, 250, ${0.22 * env})`;
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.ellipse(0, 0, o.rx, o.ry, 0, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }

            ctx.globalCompositeOperation = 'lighter';
            for (const pkt of TELEMETRY_PACKETS) {
              const o = orbits[pkt.orbitIdx];
              const theta = (t * pkt.speed + pkt.phase + p * 2.2) * Math.PI * 2;
              const lx = Math.cos(theta) * o.rx;
              const ly = Math.sin(theta) * o.ry;
              const cosT = Math.cos(o.tilt);
              const sinT = Math.sin(o.tilt);
              const x = cx + lx * cosT - ly * sinT;
              const y = cy + lx * sinT + ly * cosT;

              const g = ctx.createRadialGradient(x, y, 0, x, y, pkt.size * 4 * unit);
              g.addColorStop(0, `rgba(186, 230, 253, ${0.95 * env})`);
              g.addColorStop(0.45, `rgba(15, 98, 254, ${0.65 * env})`);
              g.addColorStop(1, 'rgba(15, 98, 254, 0)');
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(x, y, pkt.size * 4 * unit, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }
        }

        // ── STAGE 2 (0.41 → 0.64): High-Energy Intrusion Laser Beam + Deflection Sparks ──
        if (p >= 0.41 && p <= 0.64) {
          const env =
            clamp01((p - 0.41) / 0.05) * (1 - clamp01((p - 0.58) / 0.06));
          if (env > 0.02) {
            // Exact upper-left starburst impact coordinates on aegis-impact.webp (nx≈0.38, ny≈0.38)
            const hitX = cx - shieldSize * 0.13;
            const hitY = cy + height * 0.025 - shieldSize * 0.125;
            // Beam originates diagonally from far upper-left
            const srcX = hitX - width * 0.48;
            const srcY = hitY - height * 0.34;
            const flicker = 0.88 + 0.12 * Math.sin(t * 48) * Math.cos(t * 23);

            ctx.save();
            ctx.globalCompositeOperation = 'lighter';

            // 1. Expanding volumetric AI anomaly radar ring centered on shield
            const scanR = (150 + ((t * 72) % 150)) * unit;
            const ringAlpha = env * (1 - (scanR - 150 * unit) / (150 * unit)) * 0.42;
            ctx.strokeStyle = `rgba(56, 189, 248, ${ringAlpha})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(cx, cy + height * 0.025, scanR, 0, Math.PI * 2);
            ctx.stroke();

            // 2. Wide outer molten plasma beam aura
            ctx.strokeStyle = `rgba(239, 68, 68, ${0.28 * env * flicker})`;
            ctx.lineWidth = 38 * unit;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(srcX, srcY);
            ctx.lineTo(hitX, hitY);
            ctx.stroke();

            // 3. Mid bright orange-amber plasma sheath
            ctx.strokeStyle = `rgba(249, 115, 22, ${0.72 * env * flicker})`;
            ctx.lineWidth = 14 * unit;
            ctx.beginPath();
            ctx.moveTo(srcX, srcY);
            ctx.lineTo(hitX, hitY);
            ctx.stroke();

            // 4. White-hot razor core lance
            ctx.strokeStyle = `rgba(255, 247, 230, ${0.96 * env * flicker})`;
            ctx.lineWidth = 4 * unit;
            ctx.beginPath();
            ctx.moveTo(srcX, srcY);
            ctx.lineTo(hitX, hitY);
            ctx.stroke();

            // 5. Kinetic impact starburst flare right on the shield bevel
            const flareR = 64 * unit * flicker;
            const flare = ctx.createRadialGradient(hitX, hitY, 0, hitX, hitY, flareR);
            flare.addColorStop(0, `rgba(255, 251, 235, ${0.98 * env})`);
            flare.addColorStop(0.28, `rgba(251, 146, 60, ${0.85 * env})`);
            flare.addColorStop(0.62, `rgba(239, 68, 68, ${0.35 * env})`);
            flare.addColorStop(1, 'rgba(239, 68, 68, 0)');
            ctx.fillStyle = flare;
            ctx.beginPath();
            ctx.arc(hitX, hitY, flareR, 0, Math.PI * 2);
            ctx.fill();

            // 6. 42 deflected kinetic sparks spraying outward from the impact starburst
            for (const s of IMPACT_SPARKS) {
              const life = (t * 1.65 + s.tOffset) % 1;
              const dist = s.speed * unit * life;
              const sx = hitX + Math.cos(s.angle) * dist;
              const sy = hitY + Math.sin(s.angle) * dist + 54 * unit * life * life;
              const a = env * Math.sin(life * Math.PI) * 0.95;
              const r = s.size * unit * (1 - life * 0.55);
              if (a <= 0.02 || r <= 0.2) continue;

              const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 3.2);
              sg.addColorStop(0, `hsla(${s.hue + 14}, 100%, 90%, ${a})`);
              sg.addColorStop(0.45, `hsla(${s.hue}, 100%, 58%, ${a * 0.72})`);
              sg.addColorStop(1, `hsla(${s.hue - 8}, 100%, 42%, 0)`);
              ctx.fillStyle = sg;
              ctx.beginPath();
              ctx.arc(sx, sy, r * 3.2, 0, Math.PI * 2);
              ctx.fill();
            }

            ctx.restore();
          }
        }

        // ── STAGE 3 (0.64 → 0.86): Verified Emerald & Sapphire Zero-Exposure Shield Rings ──
        if (p >= 0.64 && p <= 0.86) {
          const env =
            clamp01((p - 0.64) / 0.06) * (1 - clamp01((p - 0.80) / 0.06));
          if (env > 0.02) {
            const shieldCy = cy - height * 0.09;
            ctx.save();
            ctx.translate(cx, shieldCy);
            ctx.rotate(t * 0.16);
            ctx.strokeStyle = `rgba(52, 211, 153, ${0.38 * env})`;
            ctx.lineWidth = 1.4;
            ctx.setLineDash([10 * unit, 6 * unit]);
            ctx.beginPath();
            ctx.arc(0, 0, 224 * unit, 0, Math.PI * 2);
            ctx.stroke();

            ctx.rotate(-t * 0.3);
            ctx.strokeStyle = `rgba(120, 169, 255, ${0.28 * env})`;
            ctx.setLineDash([4 * unit, 10 * unit]);
            ctx.beginPath();
            ctx.arc(0, 0, 256 * unit, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [progress]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-25 h-full w-full"
    />
  );
}
