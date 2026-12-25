import { ArrowUpRight } from "lucide-react";

const credentials = [
  {
    index: "01",
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    year: "2025",
    href: "https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url",
  },
  {
    index: "02",
    title: "ISC2 SSCP Specialization",
    issuer: "ISC2 · Coursera",
    year: "2025",
    href: "https://www.coursera.org/account/accomplishments/specialization/A569L1FT9TZH",
  },
  {
    index: "03",
    title: "Core Java Specialization",
    issuer: "LearnQuest · Coursera",
    year: "2025",
    href: "https://www.coursera.org/account/accomplishments/specialization/RT4PZTRQAUC3",
  },
  {
    index: "04",
    title: "Applied Cryptography Specialization",
    issuer: "University of Colorado · Coursera",
    year: "2024",
    href: "https://www.coursera.org/account/accomplishments/specialization/RT4PZTRQAUC3",
  },
  {
    index: "05",
    title: "CyberOps Associate",
    issuer: "Cisco Networking Academy",
    year: "2023",
    href: "https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url",
  },
  {
    index: "06",
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2023",
    href: "https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url",
  },
];

export function RecognitionSection() {
  return (
    <section id="credentials" className="border-b border-white/10 bg-[#09090b] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Title + Big Counter */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-6xl lg:text-7xl">
              CERTIFICATIONS
              <br />
              <span className="text-[#e5222d]">&amp; CREDENTIALS.</span>
            </h2>

            <div className="mt-10 flex items-baseline gap-4">
              <span className="font-display text-8xl font-extrabold leading-none text-white sm:text-9xl">
                06
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                Verified
                <br />
                Credentials
              </span>
            </div>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-zinc-400">
              Networking fundamentals, blue-team operations, ethical hacking, systems security, and
              applied cryptography — independently verifiable on Credly and Coursera.
            </p>

            <a
              href="https://www.credly.com/badges/8cb76dcc-7549-4039-a191-1c54d51c2650/public_url"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-zinc-300 transition-colors hover:text-[#e5222d]"
            >
              Verify badges on Credly
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Right: Clean Rows with Big Crimson Year */}
          <div className="divide-y divide-white/10 border-t border-b border-white/10 lg:col-span-7">
            {credentials.map((cred) => (
              <a
                key={cred.index}
                href={cred.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-white/[0.02] px-2"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono text-xs text-zinc-600 pt-1">{cred.index}</span>
                  <div>
                    <h3 className="text-base font-semibold text-white transition-colors group-hover:text-[#e5222d]">
                      {cred.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-500">{cred.issuer}</p>
                  </div>
                </div>
                <span className="font-display text-3xl font-extrabold tracking-tight text-[#e5222d] sm:text-4xl">
                  {cred.year}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
