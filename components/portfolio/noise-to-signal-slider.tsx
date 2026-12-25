"use client";

import { useState, useRef } from "react";
import { MoveHorizontal } from "lucide-react";

export function NoiseToSignalSlider() {
  const [percent, setPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(8, Math.min(92, next)));
  };

  return (
    <section className="border-b border-white/10 bg-[#09090b] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Heading + Explanation */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-6xl lg:text-7xl">
              LOG PIPELINE
              <br />
              <span className="text-[#e5222d]">COMPARISON.</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-zinc-400">
              Drag the handle to compare raw, unstructured telemetry against a hardened
              and correlated observability pipeline.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Kafka · Loki · Wazuh · Teleport PAM · Traefik
            </p>
          </div>

          {/* Right: Interactive Split Comparison */}
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              onPointerMove={(e) => {
                if (e.buttons === 1) updatePosition(e.clientX);
              }}
              onClick={(e) => updatePosition(e.clientX)}
              className="relative h-[380px] cursor-ew-resize select-none overflow-hidden rounded-lg border border-white/15 bg-[#111114] sm:h-[420px]"
            >
              {/* RIGHT LAYER (Full): HARDENED & CORRELATED */}
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#111114] via-[#13141a] to-[#1a0d10] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-sm bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Raw View
                  </span>
                  <span className="rounded-sm border border-[#e5222d]/40 bg-[#e5222d]/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#e5222d]">
                    Hardened &amp; Correlated
                  </span>
                </div>

                <div className="my-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-md border border-emerald-500/25 bg-black/50 p-4">
                    <p className="font-mono text-[10px] uppercase text-emerald-400">
                      Zero-Exposure Access
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-white">
                      Traefik TLS + Pangolin Tunnel
                    </p>
                    <p className="mt-1 font-mono text-xs text-zinc-400">
                      Teleport PAM RBAC · Session Audit ON
                    </p>
                  </div>
                  <div className="rounded-md border border-[#e5222d]/30 bg-black/50 p-4">
                    <p className="font-mono text-[10px] uppercase text-[#e5222d]">
                      ML Anomaly Score
                    </p>
                    <p className="mt-1.5 font-mono text-xl font-bold text-white">
                      ROC-AUC 0.92
                    </p>
                    <p className="mt-1 font-mono text-xs text-zinc-400">
                      Brute-force &amp; SQLi flagged in real time
                    </p>
                  </div>
                  <div className="rounded-md border border-white/10 bg-black/50 p-4 sm:col-span-2">
                    <p className="font-mono text-[10px] uppercase text-zinc-400">
                      Structured Pipeline Output
                    </p>
                    <pre className="mt-2 overflow-x-auto font-mono text-xs text-emerald-300">
{`[kafka -> loki -> wazuh] incident_id=INC-114 severity=HIGH
src=203.0.113.44 rule=5710 action=CONTAINED_AT_PFSENSE`}
                    </pre>
                  </div>
                </div>

                <p className="font-mono text-[11px] text-zinc-400">
                  Production observability &amp; automated containment ready
                </p>
              </div>

              {/* LEFT LAYER (Clipped): RAW NOISE */}
              <div
                className="absolute inset-0 flex flex-col justify-between bg-[#0c0c0e] p-6 sm:p-8"
                style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-sm border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                    Raw Unparsed Logs
                  </span>
                </div>

                <pre className="my-auto overflow-hidden font-mono text-[11px] leading-relaxed text-zinc-500 sm:text-xs">
{`Jun 30 21:14:01 srv-01 sshd[8821]: Failed password for admin from 203.0.113.44 port 51322 ssh2
Jun 30 21:14:02 srv-01 kernel: [UFW BLOCK] IN=eth0 SRC=203.0.113.44 DST=10.0.4.8 DPT=22
Jun 30 21:14:03 srv-01 nginx: 203.0.113.44 "GET /login?id=1' OR '1'='1 HTTP/1.1" 200
Jun 30 21:14:04 srv-01 sshd[8824]: Failed password for invalid user root from 203.0.113.44
Jun 30 21:14:05 srv-01 kernel: [DENY] TCP 203.0.113.44:51330 -> 10.0.4.8:22 (no alert rule)
Jun 30 21:14:06 srv-01 proxmox: node-02 cpu_wait=91% (unmonitored)
Jun 30 21:14:08 srv-01 sshd[8831]: Failed password for admin from 203.0.113.44 port 51341
// 1,420 unindexed lines · no correlation · direct port 22 exposed`}
                </pre>

                <p className="font-mono text-[11px] text-zinc-500">
                  Before telemetry normalization, hardening &amp; detection
                </p>
              </div>

              {/* Draggable Handle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 z-20 w-0.5 bg-[#e5222d]"
                style={{ left: `${percent}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#e5222d] text-white shadow-lg">
                  <MoveHorizontal className="h-4 w-4" strokeWidth={2} />
                </div>
              </div>

              {/* Accessible Range Input Overlay */}
              <input
                type="range"
                min={8}
                max={92}
                value={Math.round(percent)}
                onChange={(e) => setPercent(Number(e.target.value))}
                aria-label="Compare raw logs versus hardened and correlated pipeline"
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
