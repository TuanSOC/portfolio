const timeline = [
  {
    period: "FEB 2026 – JUL 2026",
    role: "System Administrator",
    org: "Cosigma",
    points: [
      "Built Kafka and RabbitMQ log/event streaming pipelines with structured topic/queue layouts and consumer groups.",
      "Centralized logging with Grafana Alloy + Loki; created Grafana & Zabbix dashboards and alert rules for node health and Proxmox VM metrics.",
      "Deployed Teleport PAM (RBAC, session recording, audit trail) and reduced attack surface with Traefik TLS/DNS routing and Pangolin tunnels.",
      "Operated containerized services on Docker and managed full VM lifecycles on Proxmox.",
    ],
  },
  {
    period: "JUL 2025 – SEP 2025",
    role: "Security R&D Lead (Capstone)",
    org: "FPT University",
    points: [
      "Built AI-based Unsupervised Threat Detection using Isolation Forest and Autoencoder models, reaching ROC-AUC 0.92 without labeled data.",
      "Ingested telemetry from 4+ sources via Wazuh SIEM and pfSense IPS and built a real-time Flask anomaly monitoring dashboard.",
    ],
  },
  {
    period: "SEP 2024 – DEC 2024",
    role: "SOC & Security Research Intern",
    org: "South Wave Solution (SWS)",
    points: [
      "Monitored and analyzed security & network logs in ELK/Kibana and Graylog; triaged SIEM alerts separating true threats from false positives.",
      "Audited and hardened Linux servers against CIS Benchmarks; configured and maintained firewall rules on pfSense and Barracuda.",
    ],
  },
  {
    period: "2021 – 2025",
    role: "B.Sc. Information Assurance",
    org: "FPT University",
    points: [
      "Completed core coursework in Network Security, System Hardening, OS Security, Web Security, Digital Forensics, and Vulnerability Assessment.",
    ],
  },
];

const milestones = [
  { label: "Unsupervised ML Capstone Accuracy", value: "0.92 AUC" },
  { label: "Security Data Sources Correlated", value: "4+ FEEDS" },
  { label: "Production Access Posture (Cosigma)", value: "ZERO-EXP" },
  { label: "Linux Server Compliance Baseline", value: "CIS AUDIT" },
  { label: "Cisco & ISC2 Verified Credentials", value: "06 CERTS" },
];

export function JourneySection() {
  return (
    <section id="journey" className="border-b border-white/10 bg-[#09090b] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5222d]">
          03 / The Journey
        </p>
        <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-6xl lg:text-7xl">
          EXPERIENCE <span className="text-[#e5222d]">&amp; TIMELINE.</span>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Vertical Timeline */}
          <div className="space-y-8 border-l border-white/15 pl-6 lg:col-span-7 sm:pl-8">
            {timeline.map((item) => (
              <article key={`${item.org}-${item.role}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#e5222d] ring-4 ring-[#09090b] sm:-left-[37px]"
                />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {item.role} <span className="text-zinc-500">·</span>{" "}
                      <span className="text-[#e5222d]">{item.org}</span>
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-medium text-zinc-500">{item.period}</span>
                </div>
                <ul className="mt-3 space-y-2">
                  {item.points.map((pt) => (
                    <li key={pt} className="text-sm leading-relaxed text-zinc-400">
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Right: Key Milestones — matches "LITTLE WINS. BIG MEANING." */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-4xl font-extrabold uppercase leading-[0.9] text-white">
              KEY
              <br />
              <span className="text-[#e5222d]">METRICS.</span>
            </h3>

            <div className="mt-8 divide-y divide-white/10 border-t border-b border-white/10">
              {milestones.map((m) => (
                <div key={m.label} className="flex items-center justify-between gap-4 py-4">
                  <span className="text-sm text-zinc-300">{m.label}</span>
                  <span className="shrink-0 font-mono text-sm font-bold text-[#e5222d]">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
