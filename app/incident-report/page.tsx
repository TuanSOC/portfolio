import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/portfolio/navbar";
import { ContactFooter } from "@/components/portfolio/contact-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Incident Triage Report (Sample) — Pham Minh Tuan",
  description:
    "Sample analyst-style incident triage report showing how alerts are documented for escalation and shift handover.",
};

const timeline = [
  { time: "T+00:00", event: "5 failed logins for user 'admin' from 203.0.113.44 (pfSense deny logged)" },
  { time: "T+00:03", event: "Failure count reaches 14 within a 3-minute window — Wazuh rule 5710 fires" },
  { time: "T+00:04", event: "Alert queued in SIEM; incident triage playbook initiated" },
  { time: "T+00:07", event: "Source IP geolocation checked — no match to known admin travel or VPN egress" },
  { time: "T+00:09", event: "Confirmed no successful login followed the failure burst" },
  { time: "T+00:12", event: "Source IP blocked at perimeter firewall; account placed under 24h watch" },
];

const evidence = `$ grep "203.0.113.44" /var/log/auth/pfsense.log | tail -5
2026-06-30T21:14:02Z deny tcp 203.0.113.44:51322 -> 10.0.4.8:22
2026-06-30T21:14:05Z deny tcp 203.0.113.44:51330 -> 10.0.4.8:22
2026-06-30T21:14:09Z deny tcp 203.0.113.44:51341 -> 10.0.4.8:22

$ wazuh-logtest --rule 5710
alert.level: 10
alert.description: "Multiple authentication failures (possible brute force)"
srcip: 203.0.113.44
user: admin
count: 14`;

export default function IncidentReportPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />

      <main>
        <section className="border-b border-white/10 bg-[#09090b] py-14 lg:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <Link
              href="/#work"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to selected work
            </Link>

            <p className="mt-6 font-mono text-xs uppercase tracking-wider text-[#e5222d]">
              Incident Response Sample
            </p>
            <h1 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight text-white sm:text-6xl">
              Incident Triage Report
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400">
              A structured handoff report modeled on the brute-force login triage playbook,
              demonstrating how raw SIEM and firewall events become an actionable containment record.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-5xl space-y-12 px-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { label: "Incident ID", value: "INC-2026-0630-114" },
                { label: "Severity", value: "Medium" },
                { label: "Source", value: "pfSense / Wazuh" },
                { label: "Status", value: "Closed — Contained" },
              ].map((item) => (
                <div key={item.label} className="rounded-md border border-white/10 bg-[#111114] p-5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#e5222d]">
                    {item.label}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-md border border-white/10 bg-[#111114] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                Executive Summary
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Repeated failed SSH authentication attempts against a monitored host were detected
                from a single external source. Volume and timing matched a brute-force pattern. No
                successful authentication followed the failure burst. The source IP was blocked at
                the perimeter firewall and the targeted account was placed under 24-hour monitoring.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold uppercase text-white">Timeline</h2>
              <div className="mt-4 divide-y divide-white/10 overflow-hidden rounded-md border border-white/10 bg-[#111114]">
                {timeline.map((t) => (
                  <div key={t.time} className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:gap-6">
                    <span className="w-20 shrink-0 font-mono text-xs font-medium text-[#e5222d]">
                      {t.time}
                    </span>
                    <span className="text-sm text-zinc-300">{t.event}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold uppercase text-white">Log Evidence</h2>
              <pre className="mt-4 overflow-x-auto rounded-md border border-white/10 bg-black p-6 font-mono text-xs leading-relaxed text-emerald-300 sm:text-sm">
                {evidence}
              </pre>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-md border border-white/10 bg-[#111114] p-6">
                <h2 className="font-display text-2xl font-bold uppercase text-white">Analysis</h2>
                <ul className="mt-4 space-y-2.5">
                  {[
                    "Failure volume (14 in 3 minutes) exceeds normal baseline for this host",
                    "Source IP has no association with known admin travel or VPN egress ranges",
                    "No successful login followed the burst — low confidence of compromise",
                    "Pattern matches the brute-force login triage playbook",
                  ].map((a) => (
                    <li key={a} className="flex gap-2.5 text-sm leading-relaxed text-zinc-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-md border border-white/10 bg-[#111114] p-6">
                <h2 className="font-display text-2xl font-bold uppercase text-white">
                  Recommended Actions
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {[
                    "Block source IP at perimeter firewall (completed)",
                    "Monitor affected account for 24 hours for follow-up attempts",
                    "No password reset required — no evidence of successful authentication",
                    "Enforce SSH rate-limiting and key-only access via Teleport PAM",
                  ].map((a) => (
                    <li key={a} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e5222d]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ContactFooter />
    </div>
  );
}
