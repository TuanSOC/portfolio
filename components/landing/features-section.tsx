"use client";

import { useEffect, useRef } from "react";
import { SplitReveal } from "@/components/motion/split-reveal";
import { useSectionReveal } from "@/components/motion/use-section-reveal";

const features = [
  {
    number: "01",
    title: "System & Infrastructure",
    description:
      "Architect and operate production infrastructure: Kafka & RabbitMQ log streaming pipelines, Docker & Proxmox VM lifecycles, Traefik TLS/DNS routing, Pangolin zero-exposure tunnels, Teleport PAM, and Grafana Alloy + Loki / Zabbix observability.",
    stats: { value: "8+", label: "production infra & observability platforms" },
    tags: ["Kafka", "RabbitMQ", "Docker", "Proxmox", "Traefik", "Pangolin", "Teleport PAM", "Grafana & Zabbix"],
  },
  {
    number: "02",
    title: "Networking & OSI Defense",
    description:
      "Grounded in the OSI model, switching & routing (Switch/Router), and packet-level traffic analysis. Configure pfSense & Barracuda firewall/WAF rules, audit Linux hosts against CIS Benchmarks, and trace network anomalies with Wireshark & Nmap.",
    stats: { value: "L1–L7", label: "OSI, switching, routing & firewall" },
    tags: ["OSI Model", "Switch / Router", "pfSense", "Barracuda", "Wireshark", "CIS Hardening"],
  },
  {
    number: "03",
    title: "SOC & Incident Response",
    description:
      "Monitor and correlate logs across ELK/Kibana, Wazuh, Graylog, and Grafana Loki. Execute end-to-end alert triage, incident handling, digital & network forensics, and Linux triage to separate real threats from noise.",
    stats: { value: "4+", label: "SIEM & forensic pipelines" },
    tags: ["ELK / Kibana", "Wazuh", "Graylog", "Incident Response", "Digital Forensics", "Linux Triage"],
  },
  {
    number: "04",
    title: "AI Automation, Scripting & R&D",
    description:
      "Leverage Python, ML anomaly detection (Isolation Forest, Autoencoder — ROC-AUC 0.92), and AI-assisted workflows (Claude Code, Codex CLI) to accelerate log investigation, operational scripting, and end-to-end security R&D prototyping.",
    stats: { value: "0.92", label: "ROC-AUC unsupervised ML R&D" },
    tags: ["Python", "Scikit-learn", "Claude Code", "Codex CLI", "Automation", "Security R&D"],
  },
];

// Floating dot particles visualization
function ParticleVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    canvas.addEventListener("mousemove", handleMouseMove);

    // Generate stable particle positions
    const COUNT = 70;
    const particles = Array.from({ length: COUNT }, (_, i) => {
      const seed = i * 1.618;
      return {
        bx: ((seed * 127.1) % 1),
        by: ((seed * 311.7) % 1),
        phase: seed * Math.PI * 2,
        speed: 0.4 + (seed % 0.4),
        radius: 1.2 + (seed % 2.2),
      };
    });

    let time = 0;
    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      particles.forEach((p) => {
        const flowX = Math.sin(time * p.speed * 0.4 + p.phase) * 38;
        const flowY = Math.cos(time * p.speed * 0.3 + p.phase * 0.7) * 24;

        const bx = p.bx * w;
        const by = p.by * h;
        const dx = p.bx - mx;
        const dy = p.by - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - dist * 2.8);

        const x = bx + flowX + influence * Math.cos(time + p.phase) * 36;
        const y = by + flowY + influence * Math.sin(time + p.phase) * 36;

        const pulse = Math.sin(time * p.speed + p.phase) * 0.5 + 0.5;
        const alpha = 0.08 + pulse * 0.18 + influence * 0.3;

        ctx.beginPath();
        ctx.arc(x, y, p.radius + pulse * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      });

      time += 0.016;
      frameRef.current = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-auto"
      style={{ width: "100%", height: "100%" }}
    />
  );
}

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header - Full width with diagonal layout */}
        <div className="relative mb-24 lg:mb-32">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                <span className="w-12 h-px bg-foreground/30" />
                Capabilities
              </span>
              <h2 className="text-6xl md:text-7xl lg:text-[128px] font-display tracking-tight leading-[0.9]">
                <SplitReveal>Cross-domain</SplitReveal>
                <br />
                <SplitReveal className="text-muted-foreground" delay={0.1}>capabilities.</SplitReveal>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pb-4">
              <p data-reveal className="text-xl text-muted-foreground leading-relaxed">
                Built across production infrastructure, OSI networking, SOC &amp; incident response, AI-accelerated automation, and hands-on R&amp;D — not limited to a single silo.
              </p>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Large feature card — Pillar 01 */}
          <div
            data-reveal
            className="lg:col-span-12 relative bg-black border border-foreground/10 min-h-[460px] overflow-hidden group flex"
          >
            {/* Left: text content */}
            <div className="relative flex-1 p-8 lg:p-12 bg-black text-white">
              <ParticleVisualization />
              <div className="relative z-10">
                <span className="font-mono text-sm text-white/50">{features[0].number}</span>
                <h3 className="text-3xl lg:text-4xl font-display mt-4 mb-6 group-hover:translate-x-2 transition-transform duration-500">
                  {features[0].title}
                </h3>
                <p className="text-lg text-white/65 leading-relaxed max-w-xl mb-8">
                  {features[0].description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {features[0].tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 border border-white/15 text-xs font-mono text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div>
                  <span className="text-5xl lg:text-6xl font-display">{features[0].stats.value}</span>
                  <span className="block text-sm text-white/50 font-mono mt-2">{features[0].stats.label}</span>
                </div>
              </div>
            </div>

            {/* Right: mirrored image, full height */}
            <div className="hidden lg:block relative w-[42%] shrink-0 overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Upscaled%20Image%20%2812%29-ng3RrNnsPMJ5CrtOjcPTmhHg01W11q.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center"
                style={{ transform: "scaleX(-1)" }}
              />
              {/* Fade left edge into black */}
              <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
            </div>
          </div>

          {/* Pillars 02, 03, 04 */}
          {features.slice(1).map((feature) => (
            <div
              key={feature.number}
              data-reveal
              className="lg:col-span-4 p-8 lg:p-10 border border-foreground/10 bg-foreground/[0.02] hover:border-foreground/30 transition-colors duration-300 flex flex-col justify-between gap-8 group"
            >
              <div>
                <span className="font-mono text-sm text-muted-foreground">{feature.number}</span>
                <h3 className="text-2xl lg:text-3xl font-display mt-3 mb-4 group-hover:translate-x-1 transition-transform duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm lg:text-base text-muted-foreground leading-relaxed mb-6">
                  {feature.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {feature.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 border border-foreground/10 text-xs font-mono text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-6 border-t border-foreground/10">
                <span className="text-4xl font-display">{feature.stats.value}</span>
                <span className="block text-xs text-muted-foreground font-mono mt-1">{feature.stats.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
