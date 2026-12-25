const experiences = [
  {
    company: "Cosigma",
    role: "System Administrator",
    period: "Feb 2026 – Jul 2026",
    focus: "Production Infrastructure, Telemetry Pipelines & Zero-Exposure Access",
    outcomes: [
      "Zero-Exposure Publishing (Traefik + Pangolin)",
      "PAM Audit Trail (Teleport)",
      "Real-Time Log Streaming (Kafka + Loki)",
    ],
    achievements: [
      "Built Kafka and RabbitMQ pipelines to collect, normalize, and stream logs and events for analysis; designed topic/queue layouts and consumer groups.",
      "Centralized logging with Grafana Alloy + Loki; built Grafana and Zabbix dashboards and alert rules for node health, Proxmox VM metrics, and anomalous behavior.",
      "Deployed Teleport for privileged access management (PAM) with role-based access control, session recording, and audit trails for production servers.",
      "Reduced external attack surface using Traefik (TLS termination, DNS-based routing) and Pangolin tunnels to publish internal services without direct exposure.",
      "Operated containerized workloads on Docker and managed full VM lifecycles on Proxmox.",
    ],
    stack: [
      "Kafka",
      "RabbitMQ",
      "Docker",
      "Proxmox",
      "Traefik",
      "Pangolin",
      "Teleport PAM",
      "Grafana Alloy + Loki",
      "Zabbix",
    ],
  },
  {
    company: "South Wave Solution (SWS)",
    role: "SOC & Security Research Intern",
    period: "Sep 2024 – Dec 2024",
    focus: "SIEM Monitoring, Alert Triage, Linux Hardening & Perimeter Firewalls",
    outcomes: [
      "SIEM Alert Triage (ELK + Graylog)",
      "CIS Benchmarks Linux Hardening",
      "Firewall Policy Ops (pfSense + Barracuda)",
    ],
    achievements: [
      "Monitored and analyzed security and network logs across ELK/Kibana and Graylog; triaged and categorized SIEM alerts to separate real threats from false positives.",
      "Audited and hardened Linux servers against CIS Benchmarks to reduce host-level misconfigurations.",
      "Configured and maintained firewall and web security rules on pfSense and Barracuda.",
    ],
    stack: [
      "ELK / Kibana",
      "Graylog",
      "SIEM Triage",
      "CIS Benchmarks",
      "Linux Hardening",
      "pfSense",
      "Barracuda",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-slate-200 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky heading */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                Work Experience
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Production system administration paired with hands-on SOC monitoring, Linux
                hardening, and perimeter security operations.
              </p>
            </div>
          </div>

          {/* Right chronological list */}
          <div className="space-y-6 lg:col-span-8">
            {experiences.map((exp) => (
              <article
                key={exp.company}
                className="rounded-lg border border-slate-200 bg-white p-6 transition-shadow duration-200 hover:shadow-[0_4px_12px_rgba(15,23,42,0.05)] sm:p-8"
              >
                <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-5 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {exp.role} <span className="font-normal text-slate-400">·</span>{" "}
                      <span className="text-[#1d4ed8]">{exp.company}</span>
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">{exp.focus}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-medium text-slate-500 sm:pt-1">
                    {exp.period}
                  </span>
                </div>

                {/* Key outcomes bar */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.outcomes.map((outcome) => (
                    <span
                      key={outcome}
                      className="rounded-md border border-[#1d4ed8]/20 bg-[#1d4ed8]/5 px-2.5 py-1 text-xs font-medium text-[#1d4ed8]"
                    >
                      {outcome}
                    </span>
                  ))}
                </div>

                <ul className="mt-5 space-y-3">
                  {exp.achievements.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
