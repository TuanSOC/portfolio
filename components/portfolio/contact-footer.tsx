import { ArrowRight, ArrowUp, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { CopyEmailButton } from "@/components/portfolio/copy-email-button";

export function ContactFooter() {
  return (
    <>
      <section id="contact" className="bg-[#09090b] pt-20 pb-16 lg:pt-28 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5222d]">
            04 / Contact
          </p>

          <div className="mt-4 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-6xl font-extrabold uppercase leading-[0.86] tracking-tight text-white sm:text-7xl">
                GET IN
                <br />
                <span className="text-[#e5222d]">TOUCH.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-400">
                Available for full-time positions in Systems &amp; Infrastructure, SOC &amp;
                Incident Response, and Security Engineering. Open to technical assessments.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:tinyly90891@gmail.com"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#e5222d] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#c81d27] active:scale-[0.98]"
                >
                  Send an email
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <CopyEmailButton />
              </div>
            </div>

            {/* Middle: Direct Contact Info */}
            <div className="space-y-6 lg:col-span-3 lg:pt-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  Email
                </p>
                <a
                  href="mailto:tinyly90891@gmail.com"
                  className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#e5222d]"
                >
                  <Mail className="h-3.5 w-3.5 text-zinc-500" />
                  tinyly90891@gmail.com
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  Phone / Zalo
                </p>
                <a
                  href="tel:+84981052217"
                  className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#e5222d]"
                >
                  <Phone className="h-3.5 w-3.5 text-zinc-500" />
                  +84 981 052 217
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  Based in
                </p>
                <p className="mt-1 text-sm font-medium text-white">Ho Chi Minh City, Vietnam</p>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <a
                  href="https://github.com/TuanSOC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/tuan-pham-8abb3a335/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="relative overflow-hidden rounded-md border border-white/15 bg-[#111114] p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#e5222d]">
                  Resume
                </p>
                <h3 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.9] text-white">
                  DOWNLOAD
                  <br />
                  <span className="text-[#e5222d]">CV.</span>
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  One-page PDF covering system administration at Cosigma, SOC research at SWS,
                  FPT capstone (ROC-AUC 0.92), and Cisco/ISC2 certifications.
                </p>
                <a
                  href="/Pham-Minh-Tuan-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#09090b] transition-colors hover:bg-zinc-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
              </div>
            </div>
          </div>

          <div className="mt-20 border-t border-white/10 pt-8">
            <div className="flex flex-col items-center justify-between gap-4 font-mono text-[11px] text-zinc-500 sm:flex-row">
              <p>&copy; 2026 Pham Minh Tuan</p>
              <p>Systems · Infrastructure · Security · R&amp;D</p>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-white"
              >
                Back to top
                <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
