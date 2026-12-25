"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Category = "All" | "R&D & AI" | "Infrastructure" | "Network & WAF" | "SOC & IR";

interface WorkItem {
  index: string;
  title: string;
  category: Exclude<Category, "All">;
  meta: string;
  description: string;
  image: string;
  href: string;
  tags: string[];
}

const categories: Category[] = ["All", "R&D & AI", "Infrastructure", "Network & WAF", "SOC & IR"];

const workItems: WorkItem[] = [
  {
    index: "01",
    title: "AI-Based Unsupervised Threat Detection",
    category: "R&D & AI",
    meta: "Capstone · ROC-AUC 0.92 · 2025",
    description:
      "Isolation Forest & Autoencoder models detecting brute-force and SQLi without labeled data across 4+ Wazuh & pfSense sources with a Flask dashboard.",
    image: "/images/work-ai-detection.jpg",
    href: "/projects/ai-threat-detection",
    tags: ["Python", "Scikit-learn", "Wazuh", "Flask"],
  },
  {
    index: "02",
    title: "Production Log Streaming & Observability",
    category: "Infrastructure",
    meta: "Cosigma · System Admin · 2026",
    description:
      "Kafka & RabbitMQ log/event pipelines with Grafana Alloy + Loki centralized logging and Grafana/Zabbix alerting for Proxmox VM & node health.",
    image: "/images/work-log-streaming.jpg",
    href: "/#journey",
    tags: ["Kafka", "RabbitMQ", "Grafana Loki", "Zabbix"],
  },
  {
    index: "03",
    title: "Zero-Exposure Infra & Teleport PAM",
    category: "Infrastructure",
    meta: "Cosigma · System Admin · 2026",
    description:
      "Published internal Docker & Proxmox services via Traefik (TLS/DNS routing) and Pangolin tunnels while enforcing RBAC & session recording with Teleport.",
    image: "/images/work-zero-exposure.jpg",
    href: "/#journey",
    tags: ["Teleport PAM", "Traefik", "Pangolin", "Proxmox"],
  },
  {
    index: "04",
    title: "Barracuda WAF Security Lab",
    category: "Network & WAF",
    meta: "Security Research · 2025",
    description:
      "Deployed DVWA behind Barracuda WAF, simulated DDoS, XSS, and upload-bypass attacks, and built Python SMTP/API alerting scripts.",
    image: "/images/work-waf-network.jpg",
    href: "/projects/barracuda",
    tags: ["Barracuda WAF", "DVWA", "Python SMTP"],
  },
  {
    index: "05",
    title: "Oracle SQL Database Hardening",
    category: "Network & WAF",
    meta: "On-Prem Security Lab",
    description:
      "Enforced least-privilege RBAC, enabled DML/DQL audit trails, and validated SQL injection mitigations on Oracle SQL.",
    image: "/images/work-db-hardening.jpg",
    href: "/projects/oracle-db-security",
    tags: ["Oracle SQL", "RBAC", "Auditing"],
  },
  {
    index: "06",
    title: "Incident Triage & Forensic Report",
    category: "SOC & IR",
    meta: "Playbook Sample · Wazuh + pfSense",
    description:
      "Analyst-style incident handoff showing timeline reconstruction, pfSense/Wazuh log correlation, containment, and hardening recommendations.",
    image: "/images/work-incident-response.jpg",
    href: "/incident-report",
    tags: ["Incident Response", "Wazuh", "pfSense"],
  },
];

const stackStrip = [
  "KAFKA",
  "RABBITMQ",
  "PROXMOX",
  "DOCKER",
  "TELEPORT",
  "TRAEFIK",
  "WAZUH",
  "PFSENSE",
];

export function WorkGrid() {
  const [selected, setSelected] = useState<Category>("All");

  const filtered =
    selected === "All" ? workItems : workItems.filter((item) => item.category === selected);

  return (
    <section id="work" className="border-b border-white/10 bg-[#09090b] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5222d]">
              01 / Selected Work
            </p>
            <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight text-white sm:text-6xl lg:text-7xl">
              PROJECTS<span className="text-[#e5222d]">.</span>
            </h2>
          </div>

          <a
            href="https://github.com/TuanSOC"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400 transition-colors hover:text-white"
          >
            See GitHub repos
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Filter pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "bg-[#e5222d] text-white"
                    : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Visual Work Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Link
              key={item.index}
              href={item.href}
              className="group flex flex-col overflow-hidden rounded-md border border-white/10 bg-[#111114] transition-all duration-300 hover:border-[#e5222d]/50"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent" />
                <span className="absolute top-3 right-3 rounded-sm bg-black/75 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300 backdrop-blur-sm">
                  {item.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-3xl font-extrabold leading-none text-[#e5222d]">
                      {item.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white transition-colors group-hover:text-[#e5222d]">
                        {item.title}
                      </h3>
                      <p className="font-mono text-[11px] text-zinc-500">{item.meta}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Monochrome Tech Stack Strip — matches "SEEN PART OF THE BIGGER PICTURE" */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 lg:flex-row lg:items-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            Operated across prod &amp; lab
          </span>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {stackStrip.map((brand) => (
              <span
                key={brand}
                className="font-display text-xl font-bold tracking-widest text-zinc-500 transition-colors hover:text-white"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
