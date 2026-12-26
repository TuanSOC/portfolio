import { memo, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowDown,
  Check,
  Copy,
  DownloadSimple,
  LockKey,
  ShieldCheck,
  TerminalWindow,
} from '@phosphor-icons/react';
import { CalloutPin } from './CalloutPin';
import { CoreCanvasFX } from './CoreCanvasFX';
import { PROFILE } from '../data/portfolio';

interface Core3DStageProps {
  onStageChange: (stage: number) => void;
  onExploreWork: () => void;
}

const PRELOAD_AEGIS = [
  '/images/processed/aegis-core.webp',
  '/images/processed/aegis-wing-left.webp',
  '/images/processed/aegis-wing-right.webp',
  '/images/processed/aegis-telemetry.webp',
  '/images/processed/aegis-impact.webp',
  '/images/processed/aegis-shielded.webp',
];

const DEFENSE_STACK = [
  {
    name: 'Teleport PAM',
    detail: 'RBAC & Session Audit',
    icon: LockKey,
  },
  {
    name: 'Traefik + Pangolin',
    detail: 'Zero-Exposure Tunnels',
    icon: ShieldCheck,
  },
  {
    name: 'Oracle + LLM Audit',
    detail: 'Teams Webhook Alerts',
    icon: TerminalWindow,
  },
];

/**
 * 5-Stage Scroll-Driven 3D Cybernetic Aegis Shield Assembly:
 * - Stage 0: Floating Optical Core + Left & Right Brushed-Titanium Armor Halves mechanically clamping inward!
 * - Stage 1: Unified Aegis Shield pulsing with Cobalt Kafka/Loki telemetry veins & orbital data packets
 * - Stage 2: 3D rotateY turn + High-Energy Molten Amber Intrusion Beam deflected by hexagonal kinetic armor (0.92 ROC-AUC)
 * - Stage 3: Zero-Exposure Emerald-Sapphire Shield Lock + Defense Stack (Teleport PAM, Traefik/Pangolin, Oracle LLM)
 * - Stage 4: Production-hardened Aegis Crest settling cleanly above the Portfolio Dossier
 */
export const Core3DStage = memo(function Core3DStage({
  onStageChange,
  onExploreWork,
}: Core3DStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastStageRef = useRef(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    PRELOAD_AEGIS.forEach((src) => {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
    });
  }, []);

  const { scrollYProgress: p } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(p, 'change', (v) => {
    let next = 0;
    if (v >= 0.875) next = 4;
    else if (v >= 0.625) next = 3;
    else if (v >= 0.375) next = 2;
    else if (v >= 0.14) next = 1;
    else next = 0;

    if (next !== lastStageRef.current) {
      lastStageRef.current = next;
      onStageChange(next);
    }
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  /*
   * Exact 5 x 100dvh showcase checkpoints:
   *   0.00 -> Stage 0: Optical Core + Parted Titanium Wings (Light Blueprint)
   *   0.25 -> Stage 1: Clamped Aegis Shield + Streaming Telemetry (Deep Cobalt)
   *   0.50 -> Stage 2: Active Intrusion Laser Beam Strike & AI Deflection (Obsidian)
   *   0.75 -> Stage 3: Zero-Exposure Emerald Shield Lock (Obsidian + Signal Cobalt Banner)
   *   1.00 -> Stage 4: Built for Production Crest (Light Blueprint -> flows into Selected Work)
   * All useTransforms explicitly start at 0 and terminate at 1.
   */

  // Centerpiece 3D choreography
  const shieldY = useTransform(
    p,
    [0, 0.12, 0.25, 0.50, 0.75, 0.90, 1.0],
    ['-1.5vh', '-1vh', '-1vh', '2.5vh', '-9vh', '-4vh', '1.5vh']
  );
  const shieldScale = useTransform(
    p,
    [0, 0.12, 0.25, 0.50, 0.75, 0.90, 1.0],
    [0.9, 0.96, 1.04, 1.08, 0.98, 0.88, 0.82]
  );
  const shieldRotateY = useTransform(
    p,
    [0, 0.18, 0.27, 0.44, 0.51, 0.58, 0.75, 0.90, 1.0],
    [0, 8, 0, -24, 16, 0, -10, 0, 0]
  );
  const shieldRotateZ = useTransform(
    p,
    [0, 0.25, 0.48, 0.54, 0.75, 1.0],
    [0, -1, -2.5, 2.0, -0.8, 0]
  );

  // Stage 0 -> Stage 1 Mechanical Wing Clamping Animation (pixel-registered!)
  const wingLeftX = useTransform(p, [0, 0.04, 0.19, 1], ['-38%', '-32%', '0%', '0%']);
  const wingRightX = useTransform(p, [0, 0.04, 0.19, 1], ['38%', '32%', '0%', '0%']);
  const wingLeftRot = useTransform(p, [0, 0.19, 1], [-12, 0, 0]);
  const wingRightRot = useTransform(p, [0, 0.19, 1], [12, 0, 0]);
  const assemblyPartsOpacity = useTransform(p, [0, 0.185, 0.215, 1], [1, 1, 0, 0]);

  // Unified assembled states (crossfade/wipe seamlessly once wings clamp shut at p=0.19!)
  const telemetryOpacity = useTransform(p, [0, 0.185, 0.215, 0.56, 0.60, 1], [0, 0, 1, 1, 0, 0]);

  // Stage 2: Molten kinetic hex impact wipes cleanly across from upper-left strike point!
  const impactClipRight = useTransform(p, [0, 0.41, 0.51, 1], [100, 100, 0, 0]);
  const impactClip = useMotionTemplate`inset(0 ${impactClipRight}% 0 0)`;
  const impactOpacity = useTransform(p, [0, 0.40, 0.42, 0.71, 0.75, 1], [0, 0, 1, 1, 0, 0]);

  // Stage 3 -> 4: Zero-Exposure Emerald-Teal Shield locks bottom-to-top!
  const shieldedClipTop = useTransform(p, [0, 0.64, 0.75, 1], [100, 100, 0, 0]);
  const shieldedClip = useMotionTemplate`inset(${shieldedClipTop}% 0 0 0)`;
  const shieldedOpacity = useTransform(p, [0, 0.63, 0.65, 1], [0, 0, 1, 1]);

  // Ambient glows behind shield
  const cobaltGlowOpacity = useTransform(
    p,
    [0, 0.18, 0.25, 0.40, 0.65, 0.75, 0.88, 1],
    [0, 0.15, 0.58, 0.15, 0.2, 0.52, 0, 0]
  );
  const impactGlowOpacity = useTransform(p, [0, 0.41, 0.50, 0.63, 1], [0, 0, 0.68, 0, 0]);

  // Editorial callouts per stage
  const stage0Callouts = useTransform(p, [0, 0.08, 0.14, 1], [1, 1, 0, 0]);
  const stage1Callouts = useTransform(p, [0, 0.20, 0.24, 0.32, 0.37, 1], [0, 0, 1, 1, 0, 0]);
  const stage2Callouts = useTransform(p, [0, 0.44, 0.49, 0.58, 0.63, 1], [0, 0, 1, 1, 0, 0]);
  const stage4Callouts = useTransform(p, [0, 0.91, 0.96, 1], [0, 0, 1, 1]);

  return (
    <div id="top" ref={containerRef} className="relative w-full">
      {/* Scroll-scrubbed <canvas> orbital telemetry, live intrusion laser beam & kinetic sparks */}
      <CoreCanvasFX progress={p} />

      {/* ═══════════════════════════════════════════════════════════════════
          STICKY 3D AEGIS SHIELD STAGE (Spans strictly the 500dvh showcase)
         ═══════════════════════════════════════════════════════════════════ */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <div
          className="sticky top-0 h-[100dvh] w-full overflow-hidden"
          style={{ perspective: '1100px' }}
        >
          <motion.div
            style={{
              y: shieldY,
              scale: shieldScale,
              rotateY: shieldRotateY,
              rotateZ: shieldRotateZ,
              transformStyle: 'preserve-3d',
            }}
            className="absolute inset-0 flex items-center justify-center will-change-transform"
          >
            <div className="relative w-[clamp(270px,48vmin,500px)] h-[clamp(270px,48vmin,500px)]">
              {/* Soft radial grounding shadow */}
              <div className="core-soft-shadow absolute left-1/2 bottom-[8%] h-14 w-[66%] -translate-x-1/2 rounded-full" />

              {/* Cobalt / Emerald Ambient Glow */}
              <motion.div
                style={{ opacity: cobaltGlowOpacity }}
                className="absolute inset-[4%] rounded-full will-change-opacity"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(56,189,248,0.42) 0%, rgba(15,98,254,0.18) 48%, rgba(15,98,254,0) 72%)',
                  }}
                />
              </motion.div>

              {/* Molten Amber-Crimson Kinetic Impact Glow (Stage 2) */}
              <motion.div
                style={{ opacity: impactGlowOpacity }}
                className="absolute inset-[2%] rounded-full will-change-opacity"
              >
                <div
                  className="h-full w-full rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 40% 40%, rgba(249,115,22,0.52) 0%, rgba(239,68,68,0.2) 44%, rgba(239,68,68,0) 70%)',
                  }}
                />
              </motion.div>

              {/* ── STAGE 0->1 INTERLOCKING MECHANICAL ASSEMBLY PARTS ── */}
              <motion.div
                style={{ opacity: assemblyPartsOpacity }}
                className="absolute inset-0 will-change-opacity"
              >
                {/* Left Titanium Armor Half clamping inward */}
                <motion.img
                  src="/images/processed/aegis-wing-left.webp"
                  alt=""
                  aria-hidden="true"
                  decoding="sync"
                  loading="eager"
                  style={{ x: wingLeftX, rotate: wingLeftRot }}
                  className="absolute inset-0 h-full w-full object-contain select-none will-change-transform"
                />
                {/* Right Titanium Armor Half clamping inward */}
                <motion.img
                  src="/images/processed/aegis-wing-right.webp"
                  alt=""
                  aria-hidden="true"
                  decoding="sync"
                  loading="eager"
                  style={{ x: wingRightX, rotate: wingRightRot }}
                  className="absolute inset-0 h-full w-full object-contain select-none will-change-transform"
                />
                {/* Central Machined Dark-Glass Optical Core */}
                <img
                  src="/images/processed/aegis-core.webp"
                  alt="Precision machined optical security core"
                  decoding="sync"
                  loading="eager"
                  className="absolute inset-0 h-full w-full object-contain select-none"
                />
              </motion.div>

              {/* ── STAGE 1: UNIFIED ASSEMBLED AEGIS SHIELD (COBALT TELEMETRY) ── */}
              <motion.img
                src="/images/processed/aegis-telemetry.webp"
                alt="Assembled titanium Aegis Shield streaming Kafka and Loki telemetry"
                decoding="sync"
                loading="eager"
                style={{ opacity: telemetryOpacity }}
                className="absolute inset-0 h-full w-full object-contain select-none will-change-opacity"
              />

              {/* ── STAGE 2: KINETIC HEX DEFLECTION IMPACT (AI ANOMALY ISOLATION) ── */}
              <motion.img
                src="/images/processed/aegis-impact.webp"
                alt="Aegis Shield deflecting cyber intrusion beam with hexagonal energy lattice"
                decoding="sync"
                loading="eager"
                style={{ opacity: impactOpacity, clipPath: impactClip }}
                className="absolute inset-0 h-full w-full object-contain select-none will-change-[clip-path,opacity]"
              />

              {/* ── STAGE 3->4: VERIFIED EMERALD ZERO-EXPOSURE LOCKED SHIELD ── */}
              <motion.img
                src="/images/processed/aegis-shielded.webp"
                alt="Verified zero-exposure Aegis Shield with Teleport PAM and Traefik TLS"
                decoding="sync"
                loading="eager"
                style={{ opacity: shieldedOpacity, clipPath: shieldedClip }}
                className="absolute inset-0 h-full w-full object-contain select-none will-change-[clip-path,opacity]"
              />
            </div>
          </motion.div>

          {/* Stage 0 Callouts */}
          <motion.div
            style={{ opacity: stage0Callouts }}
            className="hidden md:block absolute inset-0 will-change-opacity"
          >
            <CalloutPin
              label="Proxmox & Docker"
              sublabel="Virtualization Core"
              align="left"
              className="absolute left-1/2 top-[41dvh] -translate-x-[390px] lg:-translate-x-[455px]"
            />
            <CalloutPin
              label="Linux CIS Hardening"
              sublabel="Ubuntu · Kali · VMware"
              align="right"
              className="absolute left-1/2 top-[44dvh] translate-x-[175px] lg:translate-x-[215px]"
            />
          </motion.div>

          {/* Stage 1 Callouts */}
          <motion.div
            style={{ opacity: stage1Callouts }}
            className="hidden md:block absolute inset-0 will-change-opacity"
          >
            <CalloutPin
              label="Kafka & RabbitMQ"
              sublabel="Tuned Throughput"
              align="left"
              dark
              className="absolute left-1/2 top-[40dvh] -translate-x-[385px] lg:-translate-x-[450px]"
            />
            <CalloutPin
              label="Grafana Alloy + Loki"
              sublabel="Zabbix VM Alerting"
              align="right"
              dark
              className="absolute left-1/2 top-[43dvh] translate-x-[170px] lg:translate-x-[210px]"
            />
          </motion.div>

          {/* Stage 2 Callouts (Left pin sits cleanly below the diagonal intrusion laser beam!) */}
          <motion.div
            style={{ opacity: stage2Callouts }}
            className="hidden md:block absolute inset-0 will-change-opacity"
          >
            <CalloutPin
              label="Isolation Forest"
              sublabel="ROC-AUC 0.92 · Unlabeled"
              align="left"
              dark
              className="absolute left-1/2 top-[60dvh] -translate-x-[385px] lg:-translate-x-[455px]"
            />
            <CalloutPin
              label="Wazuh + pfSense IPS"
              sublabel="4+ Telemetry Feeds"
              align="right"
              dark
              className="absolute left-1/2 top-[44dvh] translate-x-[170px] lg:translate-x-[215px]"
            />
          </motion.div>

          {/* Stage 4 Callouts */}
          <motion.div
            style={{ opacity: stage4Callouts }}
            className="hidden md:block absolute inset-0 will-change-opacity"
          >
            <CalloutPin
              label="Teleport PAM"
              sublabel="RBAC & Session Audit"
              align="left"
              className="absolute left-1/2 top-[41dvh] -translate-x-[365px] lg:-translate-x-[425px]"
            />
            <CalloutPin
              label="Oracle + LLM Audit"
              sublabel="Real-Time Teams Alerts"
              align="right"
              className="absolute left-1/2 top-[43dvh] translate-x-[155px] lg:translate-x-[195px]"
            />
          </motion.div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          5 FULL-SCREEN FLOWING CHAPTERS (5 x 100dvh = 500dvh)
         ═══════════════════════════════════════════════════════════════════ */}

      {/* STAGE 0: HERO — OPTICAL CORE & TITANIUM ARMOR ASSEMBLY */}
      <section
        id="stage-core"
        className="relative z-10 flex h-[100dvh] w-full flex-col items-center justify-between bg-[#f5f6f8] blueprint-grid px-6 pt-20 pb-7"
      >
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#dfe3eb] bg-white px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#4b5262]">
            <span className="h-2 w-2 rounded-full bg-[#0f62fe]" />
            <span>{PROFILE.availability}</span>
            <span className="text-[#dfe3eb]">|</span>
            <span>{PROFILE.location}</span>
          </div>
          <h1 className="mt-3 text-4xl font-bold tracking-[-0.04em] text-[#101216] sm:text-6xl lg:text-[68px] leading-[0.95]">
            {PROFILE.name.toUpperCase()}
          </h1>
          <p className="mt-2 font-mono text-[12px] md:text-[13px] uppercase tracking-[0.18em] text-[#0f62fe] font-semibold">
            {PROFILE.role}
          </p>
        </div>

        <div className="flex-1" />

        <div className="relative z-30 w-full max-w-[920px] border-t border-x border-[#101216]/18 bg-[#f5f6f8]/88 pt-5 pb-3 px-6 text-center">
          <span className="absolute left-1/2 -top-[5px] h-2.5 w-2.5 -translate-x-1/2 rotate-45 border border-[#101216]/30 bg-[#f5f6f8]" />
          <p className="mx-auto max-w-[60ch] text-[13px] md:text-[14px] leading-relaxed text-[#4b5262]">
            {PROFILE.heroSummary}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#0f62fe] px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#0043ce] active:scale-[0.98]"
            >
              <DownloadSimple size={15} weight="bold" />
              <span>Download CV</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#101216]/20 bg-white px-4 py-2 text-[12px] font-medium text-[#101216] transition-colors hover:border-[#101216]/45 cursor-pointer"
            >
              {copied ? <Check size={14} className="text-[#0f62fe]" /> : <Copy size={14} />}
              <span>{copied ? 'Email Copied' : PROFILE.email}</span>
            </button>
            <span className="hidden sm:inline-flex items-center gap-1.5 pl-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6c7383]">
              <span>Scroll to assemble shield</span>
              <ArrowDown size={11} />
            </span>
          </div>
        </div>
      </section>

      {/* STAGE 1: STREAMING TELEMETRY (Deep Blueprint Cobalt) */}
      <section
        id="stage-telemetry"
        className="relative z-10 flex h-[100dvh] w-full flex-col items-center justify-between stage-cobalt px-6 pt-24 pb-10"
      >
        <div className="h-[54dvh] w-full max-w-[960px] rounded-md border border-[#78a9ff]/22" />
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl leading-none">
            STREAMING TELEMETRY
          </h2>
          <p className="mx-auto mt-2.5 max-w-[56ch] text-[13px] md:text-[14px] text-[#c6d8f7]">
            Cosigma · System Administrator (Feb – Nov 2026) — Kafka &amp; RabbitMQ pipelines streaming VM and container logs into Grafana Alloy, Loki, and Zabbix.
          </p>
        </div>
      </section>

      {/* STAGE 2: UNSUPERVISED THREAT DETECTION (Dark Matte Obsidian) */}
      <section
        id="stage-threat"
        className="relative z-10 flex h-[100dvh] w-full flex-col items-center justify-start stage-obsidian px-6 pt-[11dvh]"
      >
        <h2 className="text-center text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl leading-[1.02]">
          UNSUPERVISED
          <br />
          THREAT DETECTION
        </h2>
        <p className="mt-3 max-w-[50ch] text-center text-[13px] text-[#9fa7b8]">
          FPT Capstone · Isolation Forest &amp; Autoencoder catching brute-force and SQLi without labeled data (ROC-AUC 0.92).
        </p>
      </section>

      {/* STAGE 3: ZERO-EXPOSURE DEFENSE & LLM AUDIT (Obsidian Upper + Signal Cobalt Banner) */}
      <section
        id="stage-shield"
        className="relative z-10 flex h-[100dvh] w-full flex-col justify-between stage-obsidian"
      >
        <div className="relative flex-1 w-full">
          <div className="hidden lg:flex flex-col gap-4 absolute right-12 xl:right-20 top-1/2 -translate-y-1/2">
            {DEFENSE_STACK.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className="flex items-center justify-end gap-3.5 border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                >
                  <div className="text-right">
                    <p className="text-[15px] font-semibold text-white leading-tight">
                      {item.name}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9fa7b8] mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/12 text-emerald-300">
                    <Icon size={20} weight="fill" />
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative flex h-[32dvh] w-full flex-col items-center justify-center stage-signal-banner px-6 text-center shadow-[0_-18px_40px_rgba(0,0,0,0.45)]">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/80">
            Hardened &amp; Audited
          </span>
          <h2 className="mt-1.5 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl leading-none">
            ZERO-EXPOSURE DEFENSE
          </h2>
          <p className="mx-auto mt-2.5 max-w-[54ch] text-[13px] md:text-[14px] text-white/90">
            Teleport PAM session recording, Traefik TLS + Pangolin tunnels, and LLM-driven Oracle Database audit alerting to Microsoft Teams.
          </p>
        </div>
      </section>

      {/* STAGE 4: PRODUCTION READY — LOCKED AEGIS CREST & DOSSIER LAUNCH */}
      <section
        id="stage-ready"
        className="relative z-10 flex h-[100dvh] w-full flex-col justify-between border-b border-[#dfe3eb] bg-[#f5f6f8] blueprint-grid pt-[11dvh]"
      >
        <div className="px-6 text-center">
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101216] sm:text-5xl leading-[1.02]">
            BUILT FOR PRODUCTION
          </h2>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#4b5262]">
            0.92 ROC-AUC · 4+ SIEM Feeds · 06 Verified Credentials
          </p>
        </div>

        <div className="pointer-events-none flex flex-1 items-center justify-center">
          <div className="h-[min(56vw,430px)] w-[min(56vw,430px)] translate-y-[4%] rounded-full border border-dashed border-[#101216]/18 bg-white/45 shadow-inner flex items-center justify-center">
            <div className="h-[74%] w-[74%] rounded-full border border-emerald-600/25" />
          </div>
        </div>

        <div className="relative z-30 w-full border-t border-[#dfe3eb] bg-white/96">
          <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between lg:px-10">
            <div>
              <p className="text-[18px] font-bold tracking-tight text-[#101216]">
                {PROFILE.name} — {PROFILE.role}
              </p>
              <p className="text-[12px] text-[#4b5262]">
                Continue scrolling to inspect full case studies, log comparisons, experience timeline, and Cisco/ISC2 credentials.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#101216]/20 bg-[#f5f6f8] px-4 py-2.5 text-[12px] font-semibold text-[#101216] hover:border-[#101216]/45 transition-colors cursor-pointer"
              >
                <span>Inspect Case Studies</span>
                <ArrowDown size={14} />
              </button>
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#0f62fe] px-5 py-2.5 text-[12px] font-semibold text-white hover:bg-[#0043ce] active:scale-[0.98] transition-colors"
              >
                <DownloadSimple size={15} weight="bold" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});
