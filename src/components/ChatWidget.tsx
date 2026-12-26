import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChatCircleDots, PaperPlaneTilt, Sparkle, X } from '@phosphor-icons/react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const STARTER_PROMPTS = [
  'Tell me about your work at Cosigma',
  'Explain the 0.92 ROC-AUC capstone',
  'How did Oracle + LLM audit work?',
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        "Hi — I'm Tuan's portfolio assistant. Ask me about his Proxmox/Kafka infrastructure at Cosigma, SIEM & SOC experience, ML capstone, or Oracle LLM audit project.",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    requestAnimationFrame(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
    });

    try {
      const payload = nextMessages
        .filter((_, idx) => idx > 0) // exclude local welcome prompt from history cap
        .slice(-6);

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: payload }),
      });

      if (!res.ok) throw new Error('Chat request failed');
      const data = (await res.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            data.reply ||
            'Please reach out directly at tinyly90891@gmail.com for more details.',
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'The AI assistant is temporarily unavailable. You can reach Tuan directly at tinyly90891@gmail.com.',
        },
      ]);
    } finally {
      setLoading(false);
      requestAnimationFrame(() => {
        listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
      });
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close AI assistant' : 'Ask AI about Pham Minh Tuan'}
        className="fixed right-5 bottom-5 md:right-7 md:bottom-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#0f62fe] text-white shadow-[0_10px_28px_rgba(15,98,254,0.38)] ring-2 ring-white/40 transition-all hover:bg-[#0043ce] active:scale-[0.96] cursor-pointer"
      >
        {open ? <X size={20} weight="bold" /> : <ChatCircleDots size={23} weight="fill" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            aria-label="Portfolio AI Assistant"
            className="fixed right-4 bottom-20 md:right-7 md:bottom-22 z-50 flex w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-xl border border-[#dfe3eb] bg-white shadow-2xl overscroll-contain"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#dfe3eb] bg-[#101216] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0f62fe] text-white">
                  <Sparkle size={15} weight="fill" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold leading-tight">Ask About Tuan</p>
                  <p className="font-mono text-[10px] text-[#9fa7b8]">
                    English or Vietnamese · Instant Answers
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="p-1 text-[#9fa7b8] hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              data-lenis-prevent
              className="max-h-[320px] min-h-[210px] space-y-3 overflow-y-auto overscroll-contain bg-[#f5f6f8] p-4"
            >
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line ${
                      m.role === 'user'
                        ? 'bg-[#0f62fe] text-white'
                        : 'border border-[#dfe3eb] bg-white text-[#101216]'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-lg border border-[#dfe3eb] bg-white px-3.5 py-2 font-mono text-[11px] text-[#6c7383]">
                    Analyzing portfolio context...
                  </div>
                </div>
              )}
            </div>

            {/* Quick Starter Pills */}
            {messages.length <= 2 && (
              <div className="flex flex-wrap gap-1.5 border-t border-[#dfe3eb] bg-white px-3.5 py-2.5">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-md border border-[#dfe3eb] bg-[#f5f6f8] px-2.5 py-1 text-[11px] text-[#4b5262] transition-colors hover:border-[#0f62fe]/40 hover:text-[#0f62fe] cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-[#dfe3eb] bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                placeholder="Ask about skills, Cosigma, projects..."
                className="flex-1 rounded-md border border-[#dfe3eb] bg-[#f5f6f8] px-3 py-2 text-[13px] text-[#101216] placeholder:text-[#6c7383] focus:border-[#0f62fe] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0f62fe] text-white transition-colors hover:bg-[#0043ce] disabled:opacity-45 cursor-pointer"
              >
                <PaperPlaneTilt size={16} weight="fill" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
