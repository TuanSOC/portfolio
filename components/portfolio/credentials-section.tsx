import { ArrowUpRight, Award, GraduationCap } from "lucide-react";

const coursework = [
  "Network Security",
  "System Hardening",
  "OS Security",
  "Web Security",
  "Digital Forensics",
  "Vulnerability Assessment",
];

const certifications = [
  {
    name: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    year: "2025",
    verify: "https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url",
  },
  {
    name: "CyberOps Associate",
    issuer: "Cisco Networking Academy",
    year: "2023",
    verify: "https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url",
  },
  {
    name: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2023",
    verify: "https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url",
  },
  {
    name: "ISC2 SSCP Specialization",
    issuer: "ISC2 · Coursera",
    year: "2025",
    verify: "https://www.coursera.org/account/accomplishments/specialization/A569L1FT9TZH",
  },
  {
    name: "Applied Cryptography Specialization",
    issuer: "University of Colorado · Coursera",
    year: "2024",
    verify: "https://www.coursera.org/account/accomplishments/specialization/RT4PZTRQAUC3",
  },
  {
    name: "Core Java Specialization",
    issuer: "LearnQuest · Coursera",
    year: "2025",
    verify: "https://www.coursera.org/account/accomplishments/specialization/RT4PZTRQAUC3",
  },
];

export function CredentialsSection() {
  return (
    <section id="credentials" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Education */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
              Education &amp; Credentials
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Formal Information Assurance degree complemented by Cisco networking, blue-team, and
              systems security certifications.
            </p>

            <div className="mt-8 rounded-lg border border-slate-200 bg-[#fafafa] p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-900">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">FPT University</h3>
                  <p className="mt-0.5 text-sm text-slate-700">B.Sc. Information Assurance</p>
                  <p className="mt-1 font-mono text-xs text-slate-500">2021 – 2025</p>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Relevant Coursework
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Certifications */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-[#fafafa] overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Award className="h-4 w-4 text-[#1d4ed8]" strokeWidth={1.75} />
                  Verified Certifications
                </span>
                <span className="font-mono text-xs text-slate-500">
                  {certifications.length} credentials
                </span>
              </div>

              <div className="divide-y divide-slate-200">
                {certifications.map((cert) => (
                  <a
                    key={cert.name}
                    href={cert.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 bg-white px-6 py-4 transition-colors hover:bg-slate-50"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-900 group-hover:text-[#1d4ed8]">
                        {cert.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">{cert.issuer}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs text-slate-500">{cert.year}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1d4ed8]"
                        strokeWidth={1.75}
                      />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
