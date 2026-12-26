import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle, X } from '@phosphor-icons/react';
import type { CaseStudy } from '../data/portfolio';

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ study, onClose }: CaseStudyDrawerProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {study && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#101216]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 330, damping: 35 }}
            aria-label={study.title}
            className="fixed right-0 top-0 bottom-0 z-50 flex w-full max-w-[660px] flex-col border-l border-[#dfe3eb] bg-white text-[#101216] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#dfe3eb] bg-[#f5f6f8] px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="font-semibold text-[#0f62fe]">{study.category}</span>
                  <span className="text-[#6c7383]">·</span>
                  <span className="text-[#6c7383]">{study.period}</span>
                </div>
                <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.025em] text-[#101216]">
                  {study.title}
                </h2>
                <p className="mt-0.5 text-[13px] text-[#4b5262]">{study.role}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#dfe3eb] bg-white text-[#101216] hover:bg-[#eceff4] cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>

            {/* Scrollable Dossier Body */}
            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 space-y-7"
            >
              {study.image && (
                <div className="overflow-hidden rounded-lg border border-[#dfe3eb] bg-[#eceff4]">
                  <img
                    src={study.image}
                    alt={study.imageAlt ?? study.title}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              )}

              {/* Signal / Environment / Outcome */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  { label: 'Signal', value: study.signal },
                  { label: 'Environment', value: study.environment },
                  { label: 'Outcome', value: study.outcome },
                ].map((cell) => (
                  <div
                    key={cell.label}
                    className="rounded-lg border border-[#dfe3eb] bg-[#f5f6f8] p-3.5"
                  >
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0f62fe]">
                      {cell.label}
                    </p>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#101216]">
                      {cell.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Problem */}
              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6c7383]">
                  Problem Context
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#4b5262]">
                  {study.problem}
                </p>
              </div>

              {/* Observe -> Investigate -> Respond */}
              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6c7383]">
                  Detection &amp; Engineering Flow
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { num: '01', name: 'Observe', text: study.flow.observe },
                    { num: '02', name: 'Investigate', text: study.flow.investigate },
                    { num: '03', name: 'Respond', text: study.flow.respond },
                  ].map((step) => (
                    <div
                      key={step.num}
                      className="rounded-lg border border-[#dfe3eb] bg-white p-4"
                    >
                      <span className="font-mono text-[10px] font-semibold text-[#0f62fe]">
                        {step.num} · {step.name}
                      </span>
                      <p className="mt-1.5 text-[12px] leading-relaxed text-[#4b5262]">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Evidence Terminal Snippet */}
              {study.evidenceSnippet && (
                <div>
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6c7383]">
                    Telemetry &amp; Command Evidence
                  </h3>
                  <pre className="mt-2.5 overflow-x-auto rounded-lg bg-[#0f1218] p-4 font-mono text-[11px] leading-relaxed text-[#a5c8ff]">
                    {study.evidenceSnippet}
                  </pre>
                </div>
              )}

              {/* Actions Taken */}
              <div>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6c7383]">
                  Implementation &amp; Verification
                </h3>
                <ul className="mt-2.5 space-y-2.5">
                  {study.actions.map((action) => (
                    <li
                      key={action}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#101216]"
                    >
                      <CheckCircle
                        size={16}
                        weight="fill"
                        className="mt-0.5 shrink-0 text-[#0f62fe]"
                      />
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Takeaway */}
              <div className="rounded-lg border border-[#0f62fe]/25 bg-[#0f62fe]/[0.04] p-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0f62fe]">
                  Operational Takeaway
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#101216]">
                  {study.learned}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-4 border-t border-[#dfe3eb] bg-[#f5f6f8] px-6 py-4">
              <div className="flex flex-wrap gap-1.5">
                {study.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded bg-white border border-[#dfe3eb] px-2 py-0.5 font-mono text-[10px] text-[#4b5262]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {study.sourceUrl && (
                <a
                  href={study.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#0f62fe] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#0043ce] transition-colors"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
