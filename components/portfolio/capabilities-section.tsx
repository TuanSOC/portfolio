import { Bot, Network, Server, ShieldAlert } from "lucide-react";

const capabilities = [
  {
    code: "01",
    title: "Systems & Infrastructure",
    icon: Server,
    summary:
      "Design, deploy, and maintain reliable Linux & virtualized infrastructure with centralized telemetry and least-privilege access.",
    skills: [
      "Kafka & RabbitMQ log/event streaming",
      "Docker container ops & Proxmox VM lifecycle",
      "Traefik (TLS/DNS routing) & Pangolin tunnels",
      "Teleport PAM (RBAC, session recording, audit)",
      "Grafana Alloy + Loki & Zabbix observability",
      "Linux (Ubuntu, Kali) & Windows administration",
    ],
  },
  {
    code: "02",
    title: "Networking & OSI Security",
    icon: Network,
    summary:
      "Solid L1–L7 networking foundation for diagnosing connectivity, segmenting traffic, and defending network perimeters.",
    skills: [
      "OSI Model & TCP/IP protocol analysis",
      "Switch & Router configuration and troubleshooting",
      "pfSense firewall / IPS & Barracuda WAF policies",
      "Traffic inspection & packet forensics (Wireshark, Nmap)",
      "CIS Benchmarks host & OS hardening",
      "TLS termination & DNS-based service publishing",
    ],
  },
  {
    code: "03",
    title: "SOC & Incident Response",
    icon: ShieldAlert,
    summary:
      "Evidence-first monitoring, alert correlation, and structured incident handling from initial triage to containment.",
    skills: [
      "SIEM platforms: ELK/Kibana, Wazuh, Graylog, Loki",
      "Alert triage, log analysis & cross-source correlation",
      "Incident handling, containment & handoff reporting",
      "Digital forensics, log & network forensics",
      "Linux host triage & OWASP Top 10 attack analysis",
      "Investigation tools: Burp Suite, Metasploit (basic)",
    ],
  },
  {
    code: "04",
    title: "AI Automation, Scripting & R&D",
    icon: Bot,
    summary:
      "Apply Python, machine learning, and modern AI tooling to automate repetitive operations and prototype new security solutions.",
    skills: [
      "Python scripting for log parsing, alerting & ops",
      "AI-assisted investigation & automation (Claude Code, Codex CLI)",
      "Unsupervised ML anomaly detection (Isolation Forest, Autoencoder)",
      "Feature engineering with Pandas & Scikit-learn",
      "Rapid R&D prototyping: telemetry pipelines & Flask dashboards",
      "Translating research concepts into working lab/prod tools",
    ],
  },
];

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            Core Capabilities
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Built to work across infrastructure, networking, security operations, and R&amp;D —
            bridging system reliability with defensive security.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.code}
                className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-[#fafafa]"
              >
                <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white p-6">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#1d4ed8]/20 bg-[#1d4ed8]/8 text-[#1d4ed8]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">{cap.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{cap.summary}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-400">{cap.code}</span>
                </div>

                <ul className="grid grid-cols-1 gap-2.5 p-6">
                  {cap.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1d4ed8]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
