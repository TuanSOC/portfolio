const toolkit = [
  "Kafka & RabbitMQ",
  "Docker & Proxmox",
  "Traefik & Pangolin",
  "Teleport PAM",
  "Grafana Alloy & Loki",
  "Zabbix",
  "OSI / Switch / Router",
  "pfSense & Barracuda",
  "ELK / Kibana & Graylog",
  "Wazuh SIEM",
  "Incident Response",
  "Digital Forensics",
  "Python & ML",
  "Claude Code / Codex CLI",
];

const processSteps = [
  {
    step: "01",
    title: "ARCHITECT & HARDEN",
    desc: "Deploy Proxmox VMs, Docker services, Teleport PAM, Traefik TLS/DNS routing, and CIS Linux hardening.",
  },
  {
    step: "02",
    title: "STREAM & COLLECT",
    desc: "Normalize logs and events through Kafka, RabbitMQ, Grafana Alloy + Loki, Wazuh SIEM, and pfSense IPS.",
  },
  {
    step: "03",
    title: "DETECT & AUTOMATE",
    desc: "Combine SIEM correlation, Zabbix alerts, Python scripting, and AI-assisted workflows (Claude Code, Codex CLI).",
  },
  {
    step: "04",
    title: "INVESTIGATE & RESPOND",
    desc: "Trace OSI packet flows, triage real threats vs. false positives, contain attacks, and document clear handoffs.",
  },
  {
    step: "05",
    title: "RESEARCH & BUILD (R&D)",
    desc: "Prototype unsupervised ML detection models (ROC-AUC 0.92) and custom monitoring dashboards for real gaps.",
  },
];

export function CapabilitiesProcess() {
  return (
    <section id="about" className="border-b border-white/10 bg-[#09090b] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5222d]">
              02 / Behind the Systems
            </p>
            <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-6xl lg:text-7xl">
              TECHNICAL
              <br />
              <span className="text-[#e5222d]">BACKGROUND.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-zinc-400">
              System administration, OSI networking, SIEM-driven incident response, and
              ML-assisted threat detection — across production and lab environments.
            </p>
          </div>
        </div>

        {/* 3-Column Editorial Grid — matches reel 00:22–00:24 */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Col 1: Education & Toolkit */}
          <div className="space-y-8 lg:col-span-4">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#e5222d]">
                Education &amp; Foundation
              </h3>
              <div className="mt-4 space-y-5 border-t border-white/10 pt-4">
                <div>
                  <p className="text-sm font-semibold text-white">FPT University</p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    B.Sc. Information Assurance · 2021 – 2025
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Core Coursework</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                    Network Security, System Hardening, OS Security, Web Security, Digital
                    Forensics, Vulnerability Assessment.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Networking &amp; OSI</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                    CCNA foundation across OSI L1–L7, Switch/Router operations, TCP/IP traffic
                    analysis, and perimeter firewalls.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#e5222d]">
                Technical Toolkit
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {toolkit.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-sm border border-white/10 bg-[#111114] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: 5-Step Process */}
          <div className="lg:col-span-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#e5222d]">
              From Architecture to Response
            </h3>
            <div className="mt-4 divide-y divide-white/10 border-t border-b border-white/10">
              {processSteps.map((item) => (
                <div key={item.step} className="flex gap-4 py-4">
                  <span className="font-mono text-xs font-semibold text-[#e5222d] pt-0.5">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-bold uppercase tracking-wide text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="flex h-full flex-col justify-between rounded-md border border-white/15 bg-[#111114] p-7">
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#e5222d]">
                  Approach
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  From bare-metal infrastructure and OSI packet analysis to SIEM correlation and
                  ML-driven detection — focused on building systems that are observable, hardened,
                  and incident-ready.
                </p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                  Pham Minh Tuan
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Systems · Security · R&amp;D
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
