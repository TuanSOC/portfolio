import { useRef, useState } from 'react';
import { ArrowsLeftRight } from '@phosphor-icons/react';

export function PipelineSlider() {
  const [percent, setPercent] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(8, Math.min(92, next)));
  };

  return (
    <section
      id="pipeline"
      className="border-b border-[#dfe3eb] bg-[#f5f6f8] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Explanation */}
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101216] sm:text-4xl leading-[1.08]">
              From Raw Log Noise to Correlated Signal
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4b5262]">
              Drag across the inspector to compare unparsed host logs against a structured Kafka, Loki, Wazuh, and Teleport PAM pipeline.
            </p>
            <div className="mt-6 space-y-2.5 border-t border-[#dfe3eb] pt-5 font-mono text-[11px] text-[#4b5262]">
              <p>Before: 1,420 unindexed lines · exposed port 22 · zero correlation</p>
              <p className="text-[#0f62fe] font-medium">
                After: Wazuh rule 5710 · 0.92 ROC-AUC · perimeter containment
              </p>
            </div>
          </div>

          {/* Right Interactive Split Console */}
          <div className="lg:col-span-8">
            <div
              ref={containerRef}
              onPointerMove={(e) => {
                if (e.buttons === 1) updateFromClientX(e.clientX);
              }}
              onClick={(e) => updateFromClientX(e.clientX)}
              className="relative h-[390px] sm:h-[420px] cursor-ew-resize select-none overflow-hidden rounded-xl border border-[#101216]/15 bg-[#0f1218] shadow-[0_18px_46px_rgba(16,18,22,0.1)]"
            >
              {/* RIGHT FULL LAYER: CORRELATED & CONTAINED */}
              <div className="absolute inset-0 flex flex-col justify-between bg-[#0f1218] p-6 sm:p-8 text-white">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8d96a8]">
                    Raw View
                  </span>
                  <span className="rounded bg-[#0f62fe] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                    Hardened &amp; Correlated
                  </span>
                </div>

                <div className="my-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78a9ff]">
                      Zero-Exposure Access
                    </p>
                    <p className="mt-1.5 text-[14px] font-semibold text-white">
                      Traefik TLS + Pangolin Tunnel
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#9fa7b8]">
                      Teleport PAM RBAC · Session Audit ON
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#0f62fe]/40 bg-[#0f62fe]/12 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#78a9ff]">
                      Unsupervised ML Score
                    </p>
                    <p className="mt-1.5 font-mono text-2xl font-bold text-white">
                      0.92 ROC-AUC
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#c6d6ff]">
                      Brute-force &amp; SQLi flagged automatically
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-black/55 p-4 sm:col-span-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8d96a8]">
                      Normalized Pipeline Alert
                    </p>
                    <pre className="mt-2 overflow-x-auto font-mono text-[11px] sm:text-xs text-[#78a9ff]">
{`[kafka -> loki -> wazuh] incident=INC-2026-0630-114 severity=HIGH
src=203.0.113.44 rule=5710 attempts=14/180s action=BLOCKED_PFSENSE`}
                    </pre>
                  </div>
                </div>

                <p className="font-mono text-[11px] text-[#9fa7b8]">
                  Structured telemetry ready for Tier 1 triage &amp; handoff
                </p>
              </div>

              {/* LEFT CLIPPED LAYER: RAW UNPARSED LOG NOISE */}
              <div
                className="absolute inset-0 flex flex-col justify-between bg-[#161922] p-6 sm:p-8"
                style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                    Raw Unparsed Logs
                  </span>
                </div>

                <pre className="my-auto overflow-hidden font-mono text-[11px] leading-[1.7] text-[#8d96a8] sm:text-xs">
{`Jun 30 21:14:01 srv-01 sshd[8821]: Failed password for admin from 203.0.113.44 port 51322 ssh2
Jun 30 21:14:02 srv-01 kernel: [UFW BLOCK] IN=eth0 SRC=203.0.113.44 DST=10.0.4.8 DPT=22
Jun 30 21:14:03 srv-01 nginx: 203.0.113.44 "GET /login?id=1' OR '1'='1 HTTP/1.1" 200
Jun 30 21:14:04 srv-01 sshd[8824]: Failed password for invalid user root from 203.0.113.44
Jun 30 21:14:05 srv-01 kernel: [DENY] TCP 203.0.113.44:51330 -> 10.0.4.8:22 (no alert rule)
Jun 30 21:14:06 srv-01 proxmox: node-02 cpu_wait=91% (unmonitored)
Jun 30 21:14:08 srv-01 sshd[8831]: Failed password for admin from 203.0.113.44 port 51341
// 1,420 unindexed lines · no correlation · port 22 directly exposed`}
                </pre>

                <p className="font-mono text-[11px] text-[#7b8496]">
                  Before normalization, zero-exposure routing &amp; SIEM triage
                </p>
              </div>

              {/* Draggable Divider Line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-[#0f62fe]"
                style={{ left: `${percent}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#0f62fe] text-white shadow-lg ring-4 ring-[#0f62fe]/25">
                  <ArrowsLeftRight size={16} weight="bold" />
                </div>
              </div>

              {/* Accessible Range Slider */}
              <input
                type="range"
                min={8}
                max={92}
                value={Math.round(percent)}
                onChange={(e) => setPercent(Number(e.target.value))}
                aria-label="Compare raw unparsed logs against hardened correlated telemetry"
                className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
