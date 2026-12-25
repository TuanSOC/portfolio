"use client";

import { useState } from "react";
import { Bot, CheckCircle2, Network, Server, ShieldAlert } from "lucide-react";

interface RoleTrack {
  id: string;
  label: string;
  shortLabel: string;
  icon: typeof Server;
  headline: string;
  dayOneImpact: string[];
  proofPoint: {
    label: string;
    detail: string;
  };
  stack: string[];
}

const tracks: RoleTrack[] = [
  {
    id: "infra",
    label: "Systems & Infrastructure",
    shortLabel: "Systems & Infra",
    icon: Server,
    headline: "Own Linux servers, virtualization, observability, and secure service publishing.",
    dayOneImpact: [
      "Build and maintain Kafka & RabbitMQ log/event pipelines with structured topic layouts and consumer groups.",
      "Operate Docker workloads and Proxmox VM lifecycles with Grafana Alloy + Loki and Zabbix alerting.",
      "Lock down production access with Teleport PAM (RBAC, session recording) and Traefik + Pangolin zero-exposure tunnels.",
    ],
    proofPoint: {
      label: "Cosigma — System Administrator (Feb–Jul 2026)",
      detail:
        "Operated production Docker & Proxmox infrastructure, centralized telemetry into Loki/Grafana/Zabbix, and eliminated direct service exposure with Traefik + Pangolin.",
    },
    stack: ["Kafka", "RabbitMQ", "Docker", "Proxmox", "Traefik", "Pangolin", "Teleport PAM", "Grafana & Zabbix"],
  },
  {
    id: "network",
    label: "Networking & Security",
    shortLabel: "Networking & OSI",
    icon: Network,
    headline: "Diagnose L1–L7 network issues, harden hosts, and defend perimeter firewalls.",
    dayOneImpact: [
      "Troubleshoot connectivity, VLAN/routing paths, and packet anomalies across OSI layers using Switch/Router knowledge and Wireshark.",
      "Configure and tune pfSense firewall/IPS and Barracuda WAF policies against web and network attacks.",
      "Audit and harden Linux servers against CIS Benchmarks and secure TLS/DNS routing boundaries.",
    ],
    proofPoint: {
      label: "CCNA Certified + SWS & Barracuda WAF Lab",
      detail:
        "Maintained pfSense & Barracuda firewall rules in production/intern environments, hardened Linux hosts to CIS Benchmarks, and built automated WAF alerting.",
    },
    stack: ["OSI Model", "Switch / Router", "pfSense", "Barracuda WAF", "Wireshark", "Nmap", "CIS Benchmarks", "TLS / DNS"],
  },
  {
    id: "soc",
    label: "SOC & Incident Response",
    shortLabel: "SOC & IR",
    icon: ShieldAlert,
    headline: "Cut SIEM alert noise, correlate cross-source logs, and write clear incident handoffs.",
    dayOneImpact: [
      "Monitor and triage alerts across ELK/Kibana, Wazuh, Graylog, and Grafana Loki to separate true positives from noise.",
      "Perform host Linux triage, log & network forensics, and structured containment for brute-force or web attacks.",
      "Document concise, evidence-backed incident timelines ready for Tier 2 escalation or shift handover.",
    ],
    proofPoint: {
      label: "South Wave Solution (SWS) + CyberOps Associate",
      detail:
        "Triaged live SIEM alerts in ELK/Kibana and Graylog, investigated OWASP Top 10 & network anomalies, and built repeatable incident triage playbooks.",
    },
    stack: ["ELK / Kibana", "Wazuh", "Graylog", "Grafana Loki", "Incident Response", "Digital Forensics", "Burp Suite", "Linux Triage"],
  },
  {
    id: "rd",
    label: "AI Automation & Security R&D",
    shortLabel: "AI & R&D",
    icon: Bot,
    headline: "Prototype detection systems, automate triage workflows, and ship internal tools fast.",
    dayOneImpact: [
      "Write Python scripts for log normalization, automated SMTP/API alerting, and repeatable operational checks.",
      "Use AI-assisted workflows (Claude Code, Codex CLI) daily to accelerate log investigation, scripting, and threat research.",
      "Design and validate ML-based detection prototypes from raw telemetry ingestion to live monitoring dashboards.",
    ],
    proofPoint: {
      label: "FPT University Capstone — ROC-AUC 0.92",
      detail:
        "Built an unsupervised threat detection system (Isolation Forest + Autoencoder) ingesting 4+ Wazuh/pfSense sources with a real-time Flask monitoring dashboard.",
    },
    stack: ["Python", "Scikit-learn", "Pandas", "Isolation Forest", "Autoencoder", "Flask", "Claude Code", "Codex CLI"],
  },
];

export function RoleFitSection() {
  const [activeId, setActiveId] = useState<string>(tracks[0].id);
  const active = tracks.find((t) => t.id === activeId) ?? tracks[0];

  return (
    <section className="border-b border-slate-200 bg-[#fafafa] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              How I fit your team
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Select the role you are hiring for to see relevant day-1 impact and verified proof.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500">
            4 engineering tracks · 1 versatile hire
          </span>
        </div>

        {/* Track selector tabs */}
        <div
          role="tablist"
          aria-label="Hiring role tracks"
          className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-4"
        >
          {tracks.map((track) => {
            const Icon = track.icon;
            const isSelected = track.id === active.id;
            return (
              <button
                key={track.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveId(track.id)}
                className={`flex items-center gap-2.5 rounded-md border px-4 py-3 text-left text-sm font-medium transition-all ${
                  isSelected
                    ? "border-[#1d4ed8] bg-white text-slate-900 shadow-[0_1px_3px_rgba(29,78,216,0.12)]"
                    : "border-slate-200 bg-white/60 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${isSelected ? "text-[#1d4ed8]" : "text-slate-400"}`}
                  strokeWidth={1.75}
                />
                <span className="truncate">{track.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active track detail panel */}
        <div
          role="tabpanel"
          className="mt-4 rounded-lg border border-slate-200 border-l-4 border-l-[#1d4ed8] bg-white p-6 sm:p-8 shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#1d4ed8]">
                {active.label}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
                {active.headline}
              </h3>

              <ul className="mt-5 space-y-3">
                {active.dayOneImpact.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]"
                      strokeWidth={1.75}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-slate-200 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Verified Proof
                </span>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  {active.proofPoint.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {active.proofPoint.detail}
                </p>
              </div>

              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Relevant Stack
                </span>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
