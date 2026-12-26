import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  DownloadSimple,
  MagnifyingGlass,
  X,
} from '@phosphor-icons/react';
import { CASE_STUDIES, PROFILE, type CaseStudy } from '../data/portfolio';

interface QuickJumpModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (selector: string) => void;
  onSelectStudy: (study: CaseStudy) => void;
}

const SECTION_LINKS = [
  { label: 'Overview & Telemetry Pipeline', selector: '#top' },
  { label: 'Selected Security & Infra Work', selector: '#work' },
  { label: 'Noise-to-Signal Log Comparison', selector: '#pipeline' },
  { label: 'Experience & Education', selector: '#experience' },
  { label: 'Capabilities & Verified Credentials', selector: '#credentials' },
  { label: 'Contact & Resume', selector: '#contact' },
];

export function QuickJumpModal({
  open,
  onClose,
  onNavigate,
  onSelectStudy,
}: QuickJumpModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const q = query.trim().toLowerCase();
  const matchedSections = SECTION_LINKS.filter((s) =>
    s.label.toLowerCase().includes(q)
  );
  const matchedStudies = CASE_STUDIES.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(q))
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#101216]/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed left-1/2 top-[14vh] z-50 w-[calc(100%-2rem)] max-w-[560px] -translate-x-1/2 overflow-hidden rounded-xl border border-[#dfe3eb] bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#dfe3eb] px-4 py-3.5">
              <MagnifyingGlass size={18} className="text-[#6c7383]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, Kafka, Wazuh, Barracuda, CV..."
                className="w-full bg-transparent text-[14px] text-[#101216] placeholder:text-[#6c7383] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick jump"
                className="p-1 text-[#6c7383] hover:text-[#101216] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="max-h-[60vh] overflow-y-auto overscroll-contain p-3 space-y-4"
            >
              {matchedStudies.length > 0 && (
                <div>
                  <p className="px-2 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6c7383]">
                    Case Studies &amp; Labs
                  </p>
                  <div className="space-y-1">
                    {matchedStudies.map((study) => (
                      <button
                        key={study.id}
                        type="button"
                        onClick={() => {
                          onSelectStudy(study);
                          onClose();
                        }}
                        className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[13px] text-[#101216] hover:bg-[#f5f6f8] cursor-pointer"
                      >
                        <span className="font-medium">{study.title}</span>
                        <span className="font-mono text-[11px] text-[#0f62fe]">
                          {study.headlineMetric}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedSections.length > 0 && (
                <div>
                  <p className="px-2 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6c7383]">
                    Sections
                  </p>
                  <div className="space-y-1">
                    {matchedSections.map((sec) => (
                      <button
                        key={sec.selector}
                        type="button"
                        onClick={() => {
                          onNavigate(sec.selector);
                          onClose();
                        }}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] text-[#4b5262] hover:bg-[#f5f6f8] hover:text-[#101216] cursor-pointer"
                      >
                        <span>{sec.label}</span>
                        <ArrowRight size={14} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-[#dfe3eb] pt-2">
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-[13px] font-medium text-[#0f62fe] hover:bg-[#0f62fe]/[0.06]"
                >
                  <span>Open Pham-Minh-Tuan-CV.pdf</span>
                  <DownloadSimple size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
