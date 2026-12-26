import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ShieldWarning } from '@phosphor-icons/react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolio';

interface WorkBentoProps {
  onSelectStudy: (study: CaseStudy) => void;
}

type FilterCategory = 'All' | CaseStudy['category'];
const FILTERS: FilterCategory[] = [
  'All',
  'R&D & AI',
  'Infrastructure',
  'Database & LLM',
  'Network & WAF',
  'SOC & IR',
];

export function WorkBento({ onSelectStudy }: WorkBentoProps) {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<FilterCategory>('All');

  const visibleStudies =
    filter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === filter);

  return (
    <section id="work" className="border-b border-[#dfe3eb] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Stacked Clean Header + Filter Row (No split-header filler, respects eyebrow restraint) */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#101216] sm:text-4xl lg:text-[44px] leading-[1.08]">
              Selected Security &amp; Infrastructure Work
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-[#4b5262]">
              Production systems, unsupervised ML detection, firewall tuning labs, and SOC incident handoffs. Click any card to inspect the full case study and log evidence.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-md px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#101216] text-white'
                      : 'border border-[#dfe3eb] bg-[#f5f6f8] text-[#4b5262] hover:border-[#101216]/30 hover:text-[#101216]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 5-Cell Bento Grid (2+1 top row, 1+1+1 bottom row when All — zero blank cells!) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-6">
          {visibleStudies.map((study, idx) => {
            const isHeroSpan = filter === 'All' && idx === 0;
            const isSecondSpan = filter === 'All' && idx === 1;
            const spanClass =
              filter === 'All'
                ? isHeroSpan
                  ? 'md:col-span-4'
                  : isSecondSpan
                    ? 'md:col-span-2'
                    : 'md:col-span-2'
                : 'md:col-span-3';

            return (
              <motion.article
                key={study.id}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${spanClass} group flex flex-col overflow-hidden rounded-xl border border-[#dfe3eb] bg-[#f5f6f8] transition-all duration-300 hover:border-[#0f62fe]/50 hover:shadow-[0_14px_36px_rgba(16,18,22,0.07)]`}
              >
                <button
                  type="button"
                  onClick={() => onSelectStudy(study)}
                  className="flex h-full w-full flex-col text-left focus:outline-none cursor-pointer"
                >
                  {/* Visual Media Slot for Featured Top-Row Bento Cards */}
                  {study.image ? (
                    <div
                      className={`relative w-full overflow-hidden border-b border-[#dfe3eb] bg-[#eceff4] ${
                        isHeroSpan ? 'aspect-[21/9]' : 'aspect-[16/10]'
                      }`}
                    >
                      <img
                        src={study.image}
                        alt={study.imageAlt ?? study.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-4 top-4 rounded-md bg-[#101216]/88 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                        {study.headlineMetric}
                      </span>
                    </div>
                  ) : (
                    /* Clean Technical Telemetry Header for Lab & Playbook Cards */
                    <div className="flex items-center justify-between border-b border-[#dfe3eb] bg-white px-5 py-3.5">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-[#4b5262]">
                        <ShieldWarning size={15} className="text-[#0f62fe]" />
                        <span>{study.category}</span>
                      </div>
                      <span className="rounded bg-[#0f62fe]/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0f62fe]">
                        {study.headlineMetric}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="font-mono text-[11px] text-[#6c7383]">
                            {study.index} · {study.period}
                          </span>
                          <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[#101216] transition-colors group-hover:text-[#0f62fe]">
                            {study.title}
                          </h3>
                        </div>
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#dfe3eb] bg-white text-[#4b5262] transition-colors group-hover:border-[#0f62fe] group-hover:bg-[#0f62fe] group-hover:text-white">
                          <ArrowUpRight size={15} />
                        </span>
                      </div>

                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#4b5262]">
                        {study.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#dfe3eb] pt-4">
                      {study.tags.slice(0, isHeroSpan ? 7 : 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[#dfe3eb] bg-white px-2 py-0.5 font-mono text-[10px] text-[#4b5262]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
