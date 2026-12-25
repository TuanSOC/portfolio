"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useSectionReveal } from "@/components/motion/use-section-reveal";

const features = [
  {
    title: "Cosigma — System Administrator",
    description:
      "Feb 2026 – Jul 2026 · Built Kafka & RabbitMQ log pipelines, Grafana Alloy/Loki/Zabbix observability, Teleport PAM, Traefik + Pangolin zero-exposure tunnels, Docker & Proxmox VMs.",
  },
  {
    title: "South Wave Solution — SOC & Research",
    description:
      "Sep 2024 – Dec 2024 · Monitored ELK/Kibana & Graylog SIEM alerts, hardened Linux servers against CIS Benchmarks, and maintained pfSense & Barracuda firewall rules.",
  },
  {
    title: "AI Unsupervised Threat Detection (R&D)",
    description:
      "Jul 2025 – Sep 2025 · Capstone reaching ROC-AUC 0.92 with Isolation Forest & Autoencoder across 4+ Wazuh/pfSense sources and a real-time Flask dashboard.",
    href: "/projects/ai-threat-detection",
  },
  {
    title: "Barracuda WAF & Network Lab",
    description:
      "DVWA behind Barracuda WAF, simulated DDoS/XSS/upload-bypass attacks, and Python SMTP/API alerting automation.",
    href: "/projects/barracuda",
  },
];

export function DevelopersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  useSectionReveal(sectionRef);

  // Subtle scrub parallax on the background photo
  useEffect(() => {
    const img = bgImageRef.current;
    const section = sectionRef.current;
    if (!img || !section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(img, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="developers" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">

      {/* Image — absolute, bottom-right, behind all content */}
      <div className="absolute bottom-0 right-0 w-[55%] h-[85%] pointer-events-none opacity-20 lg:opacity-100">
        <img
          ref={bgImageRef}
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Upscaled%20Image%20%2813%29-OQ2DiR3ElVsUg8kTvTL1kC5A3Q6maM.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-left-top"
        />
        {/* Fade left edge */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
        {/* Fade top edge */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-transparent" />
      </div>

      {/* All text content sits on top */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header — Full width */}
        <div data-reveal className="mb-16">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Experience &amp; Projects
          </span>
          <h2 className="text-6xl md:text-7xl lg:text-[128px] font-display tracking-tight leading-[0.9]">
            Systems, security,
            <br />
            <span className="text-muted-foreground">and R&amp;D.</span>
          </h2>
        </div>

        {/* Description + Features — left half only */}
        <div data-reveal className="max-w-full lg:max-w-[54%]">
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-lg">
            From operating production Linux/Proxmox infrastructure and Kafka log pipelines to triaging SIEM alerts, defending OSI/perimeter layers, and prototyping AI-powered security tools.
          </p>
          <div className="grid grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const content = (
                <>
                  <h3 className="font-medium mb-1 inline-flex items-center gap-1.5">
                    {feature.title}
                    {feature.href && (
                      <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    )}
                  </h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </>
              );

              const className = `group ${feature.href ? "hover:opacity-70" : ""}`;

              return feature.href ? (
                <Link key={feature.title} href={feature.href} className={className}>
                  {content}
                </Link>
              ) : (
                <div key={feature.title} className={className}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
