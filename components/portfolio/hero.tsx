import { ArrowDown, Download, Github, Linkedin, ShieldCheck } from "lucide-react";
import { CopyEmailButton } from "@/components/portfolio/copy-email-button";

const heroStats = [
  { value: "0.92", label: "ROC-AUC ML Threat Detection" },
  { value: "04+", label: "Telemetry & SIEM Sources" },
  { value: "06", label: "Verified Industry Credentials" },
];

const domainBadges = [
  "Systems & Infrastructure",
  "OSI / Switch / Router",
  "SOC & Incident Response",
  "AI Automation & R&D",
];

export function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-white/10 bg-[#09090b] pt-14 pb-16 lg:pt-20 lg:pb-20"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 42%, rgba(229, 34, 45, 0.16) 0%, rgba(9, 9, 11, 0) 58%)",
      }}
    >
      <div className="relative mx-auto max-w-7xl px-6">

        <div className="relative z-10 grid grid-cols-1 items-end gap-10 pt-6 lg:grid-cols-12 lg:gap-8 lg:pt-12">
          {/* Left: Name + Role + CTA */}
          <div className="lg:col-span-4">
            <h1 className="font-display text-6xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-7xl">
              PHAM MINH
              <br />
              TUAN<span className="text-[#e5222d]">.</span>
            </h1>

            <p className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-zinc-200">
              Cybersecurity &amp; Infrastructure Engineer
            </p>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Building and defending production infrastructure — from Linux/Proxmox systems and
              OSI networking to SIEM operations, incident response, and ML-driven threat detection.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="/Pham-Minh-Tuan-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#e5222d] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#c81d27] active:scale-[0.98]"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={2} />
                Download CV
              </a>
              <CopyEmailButton />
            </div>
          </div>

          {/* Center: Dark Obsidian Engineering Dossier overlapping the crimson word */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-white/15 bg-[#111114]/95 p-6 shadow-[0_24px_64px_rgba(0,0,0,0.75)] backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#e5222d]/15 text-[#e5222d]">
                    <ShieldCheck className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                      Professional Summary
                    </p>
                    <p className="font-mono text-[11px] text-zinc-400">
                      Ho Chi Minh City, Vietnam
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Available
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {domainBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-sm border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <dl className="mt-5 space-y-3 border-t border-white/10 pt-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="font-mono uppercase text-zinc-500">Latest Role</dt>
                  <dd className="text-right font-medium text-zinc-200">
                    System Administrator · Cosigma (2026)
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono uppercase text-zinc-500">SOC Role</dt>
                  <dd className="text-right font-medium text-zinc-200">
                    SOC &amp; Research Intern · SWS (2024)
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono uppercase text-zinc-500">Degree</dt>
                  <dd className="text-right font-medium text-zinc-200">
                    B.Sc. Information Assurance · FPT Univ.
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-zinc-400">
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com/TuanSOC"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/tuan-pham-8abb3a335/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                </div>
                <a
                  href="#work"
                  className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-[#e5222d]"
                >
                  Scroll to explore
                  <ArrowDown className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: 3 Stacked Big Condensed Stats (matches reel right rail) */}
          <div className="flex flex-row justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-end lg:gap-7 lg:text-right">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-5xl font-extrabold leading-none tracking-tight text-white sm:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
