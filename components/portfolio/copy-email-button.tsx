"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

const EMAIL = "tinyly90891@gmail.com";

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-zinc-200 transition-colors hover:border-white/40 hover:text-white active:scale-[0.98]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={2} />
          Copied email
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-zinc-400" strokeWidth={1.75} />
          Copy email
        </>
      )}
    </button>
  );
}
