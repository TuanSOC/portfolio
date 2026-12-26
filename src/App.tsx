import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Core3DStage } from './components/Core3DStage';
import { WorkBento } from './components/WorkBento';
import { PipelineSlider } from './components/PipelineSlider';
import { ExperienceAndSkills } from './components/ExperienceAndSkills';
import { ContactFooter } from './components/ContactFooter';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { QuickJumpModal } from './components/QuickJumpModal';
import { ChatWidget } from './components/ChatWidget';
import type { CaseStudy } from './data/portfolio';

const STAGE_DOTS = [
  { id: '#stage-core', label: 'Bare Metal' },
  { id: '#stage-telemetry', label: 'Telemetry' },
  { id: '#stage-threat', label: 'AI Detection' },
  { id: '#stage-shield', label: 'Zero-Exposure' },
  { id: '#stage-ready', label: 'Production' },
];

export function App() {
  const [activeStage, setActiveStage] = useState(0);
  const [inDossier, setInDossier] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Track when user scrolls past 3D stage into the light Dossier sections
  useEffect(() => {
    const workEl = document.getElementById('work');
    if (!workEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInDossier(entry.isIntersecting || entry.boundingClientRect.top < 0);
      },
      { threshold: 0, rootMargin: '-68px 0px 0px 0px' }
    );
    observer.observe(workEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedStudy || paletteOpen) lenis.stop();
    else lenis.start();
  }, [selectedStudy, paletteOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    const isTopStage = selector.startsWith('#stage-') || selector === '#top';
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: isTopStage ? 0 : -68, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const navTheme: 'light' | 'dark' =
    !inDossier && activeStage >= 1 && activeStage <= 3 ? 'dark' : 'light';

  return (
    <div className="min-h-[100dvh] w-full bg-[#f5f6f8] text-[#101216] selection:bg-[#0f62fe] selection:text-white">
      <Navbar
        theme={navTheme}
        onNavigate={scrollToSection}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        {/* 5-Stage Scroll-Driven 3D Modular Security Core Showcase */}
        <Core3DStage
          onStageChange={setActiveStage}
          onExploreWork={() => scrollToSection('#work')}
        />

        {/* Complete Interactive Recruiter Dossier Below */}
        <WorkBento onSelectStudy={setSelectedStudy} />
        <PipelineSlider />
        <ExperienceAndSkills />
      </main>

      <ContactFooter onScrollTop={() => scrollToSection('#top')} />

      {/* Left 5-Stage 3D Progress Rail (visible during the 3D Showcase) */}
      {!inDossier && (
        <nav
          aria-label="3D core assembly stages"
          className="hidden sm:flex fixed left-5 md:left-7 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3.5"
        >
          {STAGE_DOTS.map((stage, idx) => {
            const isCurrent = activeStage === idx;
            const isDark = navTheme === 'dark';
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => scrollToSection(stage.id)}
                title={stage.label}
                aria-label={`Jump to ${stage.label}`}
                aria-current={isCurrent ? 'step' : undefined}
                className="group relative flex h-5 w-5 items-center justify-center cursor-pointer focus:outline-none"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'h-3 w-3 bg-[#0f62fe] ring-4 ring-[#0f62fe]/25'
                      : isDark
                        ? 'h-1.5 w-1.5 bg-white/40 group-hover:bg-white'
                        : 'h-1.5 w-1.5 bg-[#101216]/30 group-hover:bg-[#101216]'
                  }`}
                />
                <span
                  className={`pointer-events-none absolute left-7 whitespace-nowrap rounded px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] uppercase opacity-0 transition-opacity group-hover:opacity-100 ${
                    isDark ? 'bg-white text-[#0c0e13]' : 'bg-[#101216] text-white'
                  }`}
                >
                  {stage.label}
                </span>
              </button>
            );
          })}
        </nav>
      )}

      <CaseStudyDrawer
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />

      <QuickJumpModal
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={scrollToSection}
        onSelectStudy={setSelectedStudy}
      />

      <ChatWidget />
    </div>
  );
}

export default App;
