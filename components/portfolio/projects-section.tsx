import Link from "next/link";
import { ArrowUpRight, FileText, Github } from "lucide-react";

const secondaryProof = [
  {
    title: "Barracuda WAF Security Lab",
    category: "Network & Web Defense",
    period: "Feb 2025 – Apr 2025",
    summary:
      "Deployed DVWA behind Barracuda WAF, simulated DDoS, XSS, and upload-bypass attacks, and built Python SMTP/API alert automation.",
    tags: ["Barracuda WAF", "DVWA", "Python SMTP", "Rule Tuning"],
    href: "/projects/barracuda",
    cta: "Read case study",
  },
  {
    title: "Oracle SQL Database Security",
    category: "System & DB Hardening",
    period: "Security Lab",
    summary:
      "Implemented least-privilege RBAC, enabled DML/DQL auditing, and validated SQL injection mitigations on on-premise Oracle SQL.",
    tags: ["Oracle SQL", "RBAC", "Auditing", "Hardening"],
    href: "/projects/oracle-db-security",
    cta: "Read case study",
  },
  {
    title: "Incident Triage Report Sample",
    category: "SOC & Incident Response",
    period: "Documentation Sample",
    summary:
      "Analyst-style incident handoff demonstrating timeline reconstruction, pfSense/Wazuh log correlation, containment, and next steps.",
    tags: ["Incident Response", "Wazuh", "pfSense", "Handoff"],
    href: "/incident-report",
    cta: "View report",
    isReport: true,
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-slate-200 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            Selected Projects &amp; Proof of Work
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            R&amp;D prototypes, hands-on security engineering labs, and documented incident response
            artifacts.
          </p>
        </div>

        {/* Featured R&D Capstone Project */}
        <article className="mt-10 overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative min-h-[240px] bg-slate-900 lg:col-span-5">
              <img
                src="/images/photo-ml.jpg"
                alt="Anomaly detection network graph visualization"
                className="h-full w-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                    Capstone R&amp;D · FPT University
                  </span>
                  <p className="mt-1 font-mono text-2xl font-semibold">ROC-AUC 0.92</p>
                </div>
                <span className="rounded-md bg-white/15 px-2.5 py-1 font-mono text-xs backdrop-blur-sm">
                  4+ Telemetry Sources
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#1d4ed8]">
                    Featured R&amp;D Project
                  </span>
                  <span className="font-mono text-xs text-slate-500">Jul 2025 – Sep 2025</span>
                </div>

                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
                  AI-based Unsupervised Threat Detection
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  End-to-end security R&amp;D detecting brute-force and SQL injection attacks
                  without labeled training data, combining multi-source SIEM/IPS telemetry with
                  unsupervised ML and real-time alert visualization.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-md border border-slate-200 bg-[#fafafa] p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Challenge
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      Detect web &amp; auth attacks when labeled datasets are unavailable.
                    </p>
                  </div>
                  <div className="rounded-md border border-slate-200 bg-[#fafafa] p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Architecture
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      4+ sources (Wazuh SIEM, pfSense IPS) → Isolation Forest &amp; Autoencoder → Flask UI.
                    </p>
                  </div>
                  <div className="rounded-md border border-[#1d4ed8]/20 bg-[#1d4ed8]/5 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#1d4ed8]">
                      Result
                    </p>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-slate-900">
                      Reached ROC-AUC 0.92 with live anomaly scoring &amp; triage context.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "Python",
                    "Scikit-learn",
                    "Pandas",
                    "Isolation Forest",
                    "Autoencoder",
                    "Wazuh SIEM",
                    "pfSense IPS",
                    "Flask",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-5">
                <Link
                  href="/projects/ai-threat-detection"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 transition-colors hover:text-[#1d4ed8]"
                >
                  Read technical case study
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <a
                  href="https://github.com/TuanSOC/ProJect-AI-Unsupervised"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
                >
                  <Github className="h-4 w-4" strokeWidth={1.75} />
                  Source on GitHub
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Case Studies & Documentation */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {secondaryProof.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
                  <span className="text-[#1d4ed8]">{item.category}</span>
                  <span>{item.period}</span>
                </div>

                <h3 className="mt-3 text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 transition-colors hover:text-[#1d4ed8]"
                >
                  {item.isReport && <FileText className="h-4 w-4" strokeWidth={1.75} />}
                  {item.cta}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
