"use client";

import { useEffect, useState, useRef } from "react";
import {
  ShieldAlert,
  Database,
  FileText,
  Network,
  ShieldCheck,
  Radar,
  Terminal,
  Box,
  Activity,
  Server,
  KeyRound,
  Route,
  Cpu,
  Bot,
  Layers,
  Workflow,
} from "lucide-react";
import { useSectionReveal } from "@/components/motion/use-section-reveal";

const logos: Record<string, React.ReactNode> = {
  Kafka: <Workflow className="w-6 h-6" />,
  RabbitMQ: <Layers className="w-6 h-6" />,
  Docker: <Box className="w-6 h-6" />,
  Proxmox: <Server className="w-6 h-6" />,
  Traefik: <Route className="w-6 h-6" />,
  Teleport: <KeyRound className="w-6 h-6" />,
  "Grafana & Loki": <Activity className="w-6 h-6" />,
  Zabbix: <Database className="w-6 h-6" />,
  Wazuh: <ShieldAlert className="w-6 h-6" />,
  "ELK / Graylog": <FileText className="w-6 h-6" />,
  pfSense: <Network className="w-6 h-6" />,
  Barracuda: <ShieldCheck className="w-6 h-6" />,
  "Switch / Router": <Cpu className="w-6 h-6" />,
  "Wireshark / Nmap": <Radar className="w-6 h-6" />,
  "Python / ML": <Terminal className="w-6 h-6" />,
  "AI Automation": <Bot className="w-6 h-6" />,
};

const integrations = [
  { name: "Kafka", category: "Streaming" },
  { name: "RabbitMQ", category: "Messaging" },
  { name: "Docker", category: "Infra" },
  { name: "Proxmox", category: "Virtualization" },
  { name: "Traefik", category: "Proxy / TLS" },
  { name: "Teleport", category: "PAM" },
  { name: "Grafana & Loki", category: "Observability" },
  { name: "Zabbix", category: "Monitoring" },
  { name: "Wazuh", category: "SIEM" },
  { name: "ELK / Graylog", category: "SIEM" },
  { name: "pfSense", category: "Firewall / IPS" },
  { name: "Barracuda", category: "WAF" },
  { name: "Switch / Router", category: "OSI / Net" },
  { name: "Wireshark / Nmap", category: "Forensics" },
  { name: "Python / ML", category: "R&D" },
  { name: "AI Automation", category: "Claude / Codex" },
];

export function IntegrationsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section id="integrations" ref={sectionRef} className="relative overflow-hidden">

      {/* Header — vertically centered over the image */}
      <div className="relative z-10 pt-32 lg:pt-40 text-center">
        <span data-reveal className="inline-flex items-center gap-4 text-sm font-mono text-muted-foreground mb-8 justify-center">
          <span className="w-12 h-px bg-foreground/20" />
          Tools
          <span className="w-12 h-px bg-foreground/20" />
        </span>

        <h2 data-reveal className="text-6xl md:text-7xl lg:text-[128px] font-display tracking-tight leading-[0.9]">
          Tools I
          <br />
          <span className="text-muted-foreground">operate.</span>
        </h2>

        <p data-reveal className="mt-8 text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto">
          Hands-on with 16+ infrastructure, networking, SIEM, and AI automation platforms across production operations, SOC work, and R&amp;D.
        </p>
      </div>

      {/* Full-width image */}
      <div data-reveal className="relative left-1/2 -translate-x-1/2 w-screen -mt-16">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/connection-KeJwWPQvn6l0a7C48tCARYtNEdC92H.png"
          alt=""
          aria-hidden="true"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Integration grid — overlaps the image with proper mobile spacing */}
      <div className="relative z-10 mt-0 lg:-mt-24 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
          {integrations.map((integration, index) => (
            <div
              key={integration.name}
              data-reveal
              className={`group relative overflow-hidden p-6 lg:p-8 border transition-all duration-500 cursor-default ${
                hoveredIndex === index
                  ? "border-foreground bg-foreground/[0.04] scale-[1.02]"
                  : "border-foreground/10 hover:border-foreground/30"
              }`}
              onMouseEnter={(e) => {
                setHoveredIndex(index);
                const rect = e.currentTarget.getBoundingClientRect();
                setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
              }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
              }}
              onMouseLeave={() => {
                setHoveredIndex(null);
                setMousePos(null);
              }}
            >
              {/* Cursor-following halo */}
              {hoveredIndex === index && mousePos && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{
                    background: `radial-gradient(200px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.1) 0%, transparent 70%)`,
                  }}
                />
              )}
              {/* Category tag */}
              <span className={`absolute top-3 right-3 text-[10px] font-mono px-2 py-0.5 transition-colors ${
                hoveredIndex === index
                  ? "bg-foreground text-background"
                  : "bg-foreground/10 text-muted-foreground"
              }`}>
                {integration.category}
              </span>

              {/* Logo */}
              <div className={`w-10 h-10 mb-6 flex items-center justify-center transition-colors ${
                hoveredIndex === index ? "text-white" : "text-foreground/60"
              }`}>
                {logos[integration.name]}
              </div>

              <span className="font-medium block">{integration.name}</span>

              {/* Animated underline */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-foreground/20 overflow-hidden">
                <div className={`h-full bg-foreground transition-all duration-500 ${
                  hoveredIndex === index ? "w-full" : "w-0"
                }`} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stats row */}
        <div data-reveal className="flex flex-wrap items-center justify-between gap-8 pt-12 border-t border-foreground/10 pb-32 lg:pb-40">
          <div className="flex flex-wrap gap-12">
            {[
              { value: "16+", label: "Core platforms" },
              { value: "Multi-domain", label: "Infra, Net, SOC, AI" },
              { value: "Prod & Lab", label: "Battle-tested" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-3">
                <span className="text-3xl font-display">{stat.value}</span>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>

          <a href="https://github.com/TuanSOC" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-foreground transition-colors">
            View GitHub
            <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
