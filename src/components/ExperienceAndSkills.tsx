import { ArrowUpRight, Certificate } from '@phosphor-icons/react';
import { CREDENTIALS, EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/portfolio';

export function ExperienceAndSkills() {
  return (
    <>
      {/* SECTION 4: STICKY-LEFT EXPERIENCE & EDUCATION TIMELINE */}
      <section
        id="experience"
        className="border-b border-[#dfe3eb] bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Sticky Summary */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101216] sm:text-4xl leading-[1.08]">
                  Experience &amp; Education
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#4b5262]">
                  Production Linux &amp; Proxmox operations combined with SOC alert triage, CIS hardening, and Information Assurance foundations.
                </p>
              </div>
            </div>

            {/* Right Chronological Entries */}
            <div className="space-y-6 lg:col-span-8">
              {EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  className="rounded-xl border border-[#dfe3eb] bg-[#f5f6f8] p-6 sm:p-8"
                >
                  <div className="flex flex-col justify-between gap-2 border-b border-[#dfe3eb] pb-5 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-[#101216]">
                        {exp.role}{' '}
                        <span className="font-normal text-[#6c7383]">·</span>{' '}
                        <span className="text-[#0f62fe]">{exp.organization}</span>
                      </h3>
                      <p className="mt-1 text-[13px] text-[#4b5262]">{exp.focus}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[12px] font-medium text-[#6c7383] sm:pt-1">
                      {exp.period}
                    </span>
                  </div>

                  {/* Outcomes Badges */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.outcomes.map((outcome) => (
                      <span
                        key={outcome}
                        className="rounded-md border border-[#0f62fe]/25 bg-[#0f62fe]/[0.06] px-2.5 py-1 font-mono text-[11px] font-medium text-[#0f62fe]"
                      >
                        {outcome}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[14px] leading-relaxed text-[#2d323e]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f62fe]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#dfe3eb] pt-4">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#dfe3eb] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#4b5262]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CAPABILITIES MATRIX (2x2 CARDS) + VERIFIED CREDENTIALS LEDGER */}
      <section
        id="credentials"
        className="border-b border-[#dfe3eb] bg-[#f5f6f8] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          {/* Grouped Capability Cards (2x2 grid — replaces dense spec lists!) */}
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101216] sm:text-4xl leading-[1.08]">
              Technical Capabilities &amp; Verified Credentials
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-[#4b5262]">
              Core operational stack across blue-team monitoring, bare-metal infrastructure, and independently verifiable Cisco and ISC2 certifications.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-[#dfe3eb] bg-white p-6"
                >
                  <h3 className="text-[17px] font-semibold tracking-tight text-[#101216]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#4b5262]">{group.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#dfe3eb] bg-[#f5f6f8] px-2.5 py-1 font-mono text-[11px] font-medium text-[#101216]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Certifications Ledger */}
          <div className="mt-16 rounded-xl border border-[#dfe3eb] bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#dfe3eb] pb-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0f62fe]/10 text-[#0f62fe]">
                  <Certificate size={22} weight="fill" />
                </span>
                <div>
                  <h3 className="text-[20px] font-semibold tracking-tight text-[#101216]">
                    06 Verified Industry Certifications
                  </h3>
                  <p className="text-[13px] text-[#4b5262]">
                    Cisco Networking Academy, ISC2, and Coursera specializations
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.credly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#0f62fe] hover:underline"
              >
                <span>Verify on Credly</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="divide-y divide-[#dfe3eb]">
              {CREDENTIALS.map((cred) => (
                <a
                  key={cred.index}
                  href={cred.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-4 transition-colors hover:bg-[#f5f6f8]/80 px-2 rounded-md"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-[11px] text-[#6c7383]">
                      {cred.index}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-semibold text-[#101216] transition-colors group-hover:text-[#0f62fe]">
                        {cred.title}
                      </p>
                      <p className="text-[12px] text-[#6c7383]">{cred.issuer}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-[14px] font-semibold text-[#101216]">
                      {cred.year}
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="text-[#6c7383] transition-colors group-hover:text-[#0f62fe]"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
