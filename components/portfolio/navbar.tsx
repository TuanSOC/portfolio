"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Work", href: "/#work" },
  { name: "Credentials", href: "/#credentials" },
  { name: "About", href: "/#about" },
  { name: "Journey", href: "/#journey" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="font-display text-2xl font-extrabold tracking-tight text-white">
          TUAN<span className="text-[#e5222d]">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <span className="hidden lg:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available
          </span>
          <a
            href="/Pham-Minh-Tuan-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-xs text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            CV
          </a>
          <a
            href="/#contact"
            className="whitespace-nowrap rounded-full bg-white px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#09090b] transition-colors hover:bg-zinc-200 active:scale-[0.98]"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden rounded-md p-2 text-zinc-300 hover:bg-white/10"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#09090b] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-sm font-medium text-zinc-300 hover:text-white"
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              <a
                href="/Pham-Minh-Tuan-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2 font-mono text-xs text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </a>
              <a
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-white px-4 py-2 font-mono text-xs font-semibold uppercase text-[#09090b]"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
