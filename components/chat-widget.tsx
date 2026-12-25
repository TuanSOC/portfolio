"use client";

import { useEffect, useRef, useState } from "react";
import { MessageSquare, Send } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const MAX_INPUT_LENGTH = 500;
const MAX_HISTORY = 6;
const TYPE_CHUNK_MS = 18;

const SUGGESTED_PROMPTS = [
  "What's Tuan's infrastructure & system experience?",
  "Tell me about the AI threat detection R&D project",
  "Can he handle both SOC/IR and Systems roles?",
];

async function fetchReply(messages: Message[], onWord: (soFar: string) => void) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: messages.slice(-MAX_HISTORY) }),
  });

  const data = (await res.json()) as { reply?: string };
  const words = (data.reply ?? "").split(" ");

  for (let i = 0; i < words.length; i++) {
    onWord(words.slice(0, i + 1).join(" "));
    if (i < words.length - 1) await new Promise((r) => setTimeout(r, TYPE_CHUNK_MS));
  }
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-chat-widget", handler);
    return () => window.removeEventListener("open-chat-widget", handler);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages([...nextMessages, { role: "assistant", content: "" }]);
    setInput("");
    setIsStreaming(true);

    try {
      await fetchReply(nextMessages, (soFar) => {
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: soFar };
          return updated;
        });
      });
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open portfolio assistant"
        className="fixed bottom-6 right-6 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#e5222d] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(229,34,45,0.35)] transition-colors hover:bg-[#c81d27] active:scale-[0.98]"
      >
        <MessageSquare className="h-4 w-4" strokeWidth={2} />
        <span className="hidden sm:inline">Ask AI</span>
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="flex w-full flex-col border-white/10 bg-[#09090b] p-0 text-white sm:max-w-md"
        >
          <SheetHeader className="border-b border-white/10 p-6">
            <SheetTitle className="font-display text-2xl font-bold uppercase tracking-wide text-white">
              Ask about Pham Minh Tuan
            </SheetTitle>
            <SheetDescription className="text-xs text-zinc-400">
              AI assistant grounded in CV &amp; portfolio — Systems, Infrastructure, Networking,
              SOC/IR, and R&amp;D.
            </SheetDescription>
          </SheetHeader>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-6">
            {messages.length === 0 && (
              <div className="flex flex-col gap-2">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => send(prompt)}
                    className="rounded-md border border-white/10 bg-[#111114] px-4 py-3 text-left text-sm text-zinc-300 transition-colors hover:border-[#e5222d]/60 hover:text-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-md px-4 py-3 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#e5222d] text-white"
                    : "border border-white/10 bg-[#111114] text-zinc-200"
                }`}
              >
                {m.content || (isStreaming && i === messages.length - 1 ? "···" : "")}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-[#09090b] p-4"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={MAX_INPUT_LENGTH}
              disabled={isStreaming}
              placeholder="Ask a question..."
              className="flex-1 rounded-md border border-white/15 bg-[#111114] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#e5222d] focus:outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isStreaming || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e5222d] text-white transition-colors hover:bg-[#c81d27] disabled:opacity-30"
            >
              <Send className="h-4 w-4" strokeWidth={2} />
            </button>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}
