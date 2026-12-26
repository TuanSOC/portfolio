import { DownloadSimple, TerminalWindow } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'light' | 'dark';
  onNavigate: (selector: string) => void;
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { label: 'Aegis 3D', href: '#top' },
  { label: 'Work', href: '#work' },
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Experience', href: '#experience' },
  { label: 'Credentials', href: '#credentials' },
];

export function Navbar({ theme, onNavigate, onOpenPalette }: NavbarProps) {
  const isDark = theme === 'dark';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 h-[68px] w-full border-b transition-colors duration-300 backdrop-blur-md ${
        isDark
          ? 'border-white/10 bg-[#0c0e13]/80 text-white'
          : 'border-[#dfe3eb] bg-[#f5f6f8]/88 text-[#101216]'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-6 lg:px-10">
        {/* Monogram + Name */}
        <button
          type="button"
          onClick={() => onNavigate('#top')}
          className="flex items-center gap-3 text-left focus:outline-none cursor-pointer"
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-md font-mono text-xs font-semibold tracking-tight transition-colors ${
              isDark ? 'bg-[#0f62fe] text-white' : 'bg-[#101216] text-white'
            }`}
          >
            PT
          </span>
          <div className="leading-tight">
            <span className="block text-[14px] font-semibold tracking-tight">
              {PROFILE.name}
            </span>
            <span
              className={`hidden sm:block font-mono text-[10px] uppercase tracking-[0.12em] ${
                isDark ? 'text-[#9fa7b8]' : 'text-[#6c7383]'
              }`}
            >
              System &amp; Security
            </span>
          </div>
        </button>

        {/* Single-line Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => onNavigate(item.href)}
              className={`text-[13px] font-medium transition-colors cursor-pointer ${
                isDark
                  ? 'text-[#b5bfd1] hover:text-white'
                  : 'text-[#4b5262] hover:text-[#101216]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            className={`hidden sm:inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
              isDark
                ? 'border-white/15 bg-white/5 text-[#d0d7e3] hover:border-white/30 hover:text-white'
                : 'border-[#dfe3eb] bg-white text-[#4b5262] hover:border-[#101216]/30 hover:text-[#101216]'
            }`}
            aria-label="Open quick navigation palette"
          >
            <TerminalWindow size={14} />
            <span>Quick Jump</span>
            <kbd
              className={`rounded px-1.5 py-0.5 text-[10px] ${
                isDark ? 'bg-white/10 text-white' : 'bg-[#eceff4] text-[#4b5262]'
              }`}
            >
              Ctrl K
            </kbd>
          </button>

          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#0f62fe] px-4 py-2 text-[12px] font-semibold tracking-wide text-white transition-colors hover:bg-[#0043ce] active:scale-[0.98]"
          >
            <DownloadSimple size={15} weight="bold" />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
