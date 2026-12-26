import { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  Phone,
} from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolio';

interface ContactFooterProps {
  onScrollTop: () => void;
}

export function ContactFooter({ onScrollTop }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-white pt-20 pb-12 lg:pt-24">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Callout */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101216] sm:text-5xl leading-[1.04]">
              Ready for SOC Tier 1 &amp; Infrastructure Teams.
            </h2>
            <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-[#4b5262]">
              Available for full-time roles in Security Operations, Incident Response, and Linux/Proxmox Infrastructure Engineering in Ho Chi Minh City or remote.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#0f62fe] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#0043ce] active:scale-[0.98]"
              >
                <EnvelopeSimple size={16} weight="bold" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#101216]/20 bg-[#f5f6f8] px-5 py-3 text-[13px] font-medium text-[#101216] transition-colors hover:border-[#101216]/45 cursor-pointer"
              >
                {copied ? <Check size={16} className="text-[#0f62fe]" /> : <Copy size={16} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#101216]/20 bg-white px-5 py-3 text-[13px] font-medium text-[#101216] transition-colors hover:border-[#101216]/45"
              >
                <DownloadSimple size={16} />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Direct Channels */}
          <div className="rounded-xl border border-[#dfe3eb] bg-[#f5f6f8] p-6 lg:col-span-5">
            <dl className="space-y-4 text-[14px]">
              <div className="flex items-center justify-between gap-4 border-b border-[#dfe3eb] pb-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6c7383]">
                  Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-[#101216] hover:text-[#0f62fe] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-[#dfe3eb] pb-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6c7383]">
                  Phone / Zalo
                </dt>
                <dd>
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-1.5 font-medium text-[#101216] hover:text-[#0f62fe] transition-colors"
                  >
                    <Phone size={14} />
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-[#dfe3eb] pb-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6c7383]">
                  Location
                </dt>
                <dd className="font-medium text-[#101216]">{PROFILE.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 pt-1">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6c7383]">
                  Profiles
                </dt>
                <dd className="flex items-center gap-4">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#101216] hover:text-[#0f62fe]"
                  >
                    <GithubLogo size={16} />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#101216] hover:text-[#0f62fe]"
                  >
                    <LinkedinLogo size={16} />
                    LinkedIn
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#dfe3eb] pt-6 font-mono text-[11px] text-[#6c7383] sm:flex-row">
          <p>© 2026 {PROFILE.name} ({PROFILE.nativeName})</p>
          <p>SOC Operations · Systems · Infrastructure · Security R&amp;D</p>
          <button
            type="button"
            onClick={onScrollTop}
            className="inline-flex items-center gap-1.5 font-medium text-[#101216] hover:text-[#0f62fe] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
