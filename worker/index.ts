interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  GROQ_API_KEY?: string;
  GROQ_API_KEY_BACKUP?: string;
  GROQ_MODEL?: string;
  GEMINI_API_KEY?: string;
  GEMINI_API_KEY_BACKUP?: string;
  GEMINI_MODEL?: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface Attempt {
  provider: 'groq' | 'gemini';
  key: string;
  model: string;
}

const MAX_HISTORY = 6;
const MAX_MESSAGE_LENGTH = 500;
const REQUEST_TIMEOUT_MS = 10_000;
const RETRYABLE_STATUS = new Set([401, 403, 404, 429, 500, 502, 503, 504]);
const DEFAULT_GROQ_MODELS = ['openai/gpt-oss-20b', 'openai/gpt-oss-120b', 'qwen/qwen3.8-27b'];

const FALLBACK_TEXT =
  'The AI assistant is temporarily unavailable. Please reach out directly at tinyly90891@gmail.com.';

const SYSTEM_PROMPT = `You are the recruiter-facing assistant embedded on Pham Minh Tuan's portfolio site. Answer only questions about Tuan, his skills, experience, projects, and how to contact him. Be concise (under 150 words), factual, and friendly. Reply in the same language the visitor used (English or Vietnamese). If asked anything unrelated to Tuan or his portfolio, politely decline and suggest emailing him instead.

Your reply is rendered as plain text, not markdown — never use *, -, #, or any other markdown syntax. Write in plain prose sentences, using commas or line breaks instead of list markers.

Profile: Pham Minh Tuan (Phạm Minh Tuấn) — System & Security Engineer based in Ho Chi Minh City, Vietnam.
Summary: IT engineer with production experience in system administration, virtualization, monitoring and access management, paired with SOC experience in SIEM monitoring, alert triage, log analysis, and incident response. Uses AI tools daily (Claude Code, Codex CLI) to automate, troubleshoot, and learn faster.

Work Experience:
Cosigma (Feb 2026 – Nov 2026) — System Administrator: Managed VM lifecycle on Proxmox and containerized production services on Docker; built and tuned Kafka and RabbitMQ log/event streaming pipelines (topic/queue layout, consumer groups); centralized logging with Grafana Alloy + Loki and Grafana/Zabbix alerting dashboards; deployed Teleport PAM (RBAC, session recording, audit trail); reduced attack surface using Traefik TLS/DNS routing and Pangolin zero-exposure tunnels.
South Wave Solution / SWS (Sep 2024 – Dec 2024) — SOC & Security Research Intern: Monitored and analyzed security/network logs in ELK/Kibana and Graylog; triaged SIEM alerts separating threats from false positives; hardened Linux servers against CIS Benchmarks; managed firewall rules on pfSense and Barracuda.

Key Projects:
AI-Based Unsupervised Threat Detection (Capstone, FPT University, Jul – Sep 2025): Detected brute-force and SQLi attacks without labeled data using Isolation Forest and Autoencoder models reaching ROC-AUC 0.92 across 4+ Wazuh SIEM and pfSense IPS data sources, with a real-time Flask monitoring dashboard (github.com/TuanSOC/ProJect-AI-Unsupervised).
Oracle Database Audit Monitoring with LLM (Apr – Jun 2025): Collected and parsed Oracle audit logs in Python, applied an LLM to analyze user privileges and recommend least-privilege policies, and sent real-time anomaly alerts to Microsoft Teams via webhook.
Barracuda WAF Security Lab (Feb – Apr 2025): Deployed DVWA behind Barracuda WAF, simulated DDoS, XSS, and upload-bypass attacks, tuned mitigation rules, and built Python SMTP/API alerting.

Skills: Linux (Ubuntu, Kali), Windows, VMware, Proxmox, Docker, TCP/IP, LAN, VPN, DNS, Traefik, TLS, pfSense, Barracuda, ELK, Wazuh, Graylog, Grafana, Zabbix, Loki, Kafka, RabbitMQ, Oracle, MongoDB, PostgreSQL, Teleport PAM, Wireshark, Nmap, Burp Suite, Metasploit, Python, AI automation.
Education: FPT University — B.Sc. Information Assurance (2021 – 2025).
Certifications: Cisco CCNA (2023), Cisco CyberOps Associate (2023), Cisco Ethical Hacker (2025), ISC2 SSCP Specialization (2025), Applied Cryptography Specialization (2024), Core Java Specialization (2025).
Contact: Email tinyly90891@gmail.com, Phone/Zalo +84 981 052 217, LinkedIn linkedin.com/in/tuan-pham-8abb3a335, GitHub github.com/TuanSOC.`;

function splitCsv(value: string | undefined): string[] {
  return (value ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function buildAttempts(env: Env): Attempt[] {
  const groqModels = env.GROQ_MODEL?.trim()
    ? [env.GROQ_MODEL.trim(), ...DEFAULT_GROQ_MODELS]
    : DEFAULT_GROQ_MODELS;
  const geminiModel = env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';

  const groqKeys = [env.GROQ_API_KEY?.trim(), ...splitCsv(env.GROQ_API_KEY_BACKUP)].filter(
    (k): k is string => Boolean(k)
  );
  const geminiKeys = [env.GEMINI_API_KEY?.trim(), ...splitCsv(env.GEMINI_API_KEY_BACKUP)].filter(
    (k): k is string => Boolean(k)
  );

  const attempts: Attempt[] = [];
  for (const key of groqKeys) {
    for (const model of groqModels) {
      attempts.push({ provider: 'groq', key, model });
    }
  }
  for (const key of geminiKeys) {
    attempts.push({ provider: 'gemini', key, model: geminiModel });
  }
  return attempts;
}

function sanitizeMessages(value: unknown): ChatMessage[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_HISTORY) return null;
  const out: ChatMessage[] = [];
  for (const m of value) {
    if (
      !m ||
      typeof m !== 'object' ||
      ((m as { role?: unknown }).role !== 'user' &&
        (m as { role?: unknown }).role !== 'assistant') ||
      typeof (m as { content?: unknown }).content !== 'string'
    ) {
      return null;
    }
    const content = (m as { content: string }).content;
    if (content.length === 0 || content.length > MAX_MESSAGE_LENGTH) return null;
    out.push({ role: (m as { role: 'user' | 'assistant' }).role, content });
  }
  return out;
}

async function getReply(env: Env, messages: ChatMessage[]): Promise<string> {
  for (const attempt of buildAttempts(env)) {
    try {
      const res =
        attempt.provider === 'groq'
          ? await fetch('https://api.groq.com/openai/v1/chat/completions', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${attempt.key}`,
              },
              body: JSON.stringify({
                model: attempt.model,
                stream: false,
                max_tokens: 1024,
                messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
              }),
              signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
            })
          : await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${attempt.model}:generateContent?key=${attempt.key}`,
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  contents: messages.map((m) => ({
                    role: m.role === 'assistant' ? 'model' : 'user',
                    parts: [{ text: m.content }],
                  })),
                  systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
                  generationConfig: { maxOutputTokens: 512 },
                }),
                signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
              }
            );

      if (res.ok) {
        const json = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const rawText =
          attempt.provider === 'groq'
            ? json.choices?.[0]?.message?.content
            : json.candidates?.[0]?.content?.parts?.[0]?.text;
        const text = rawText?.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
        if (text) return text;
        continue;
      }
      if (!RETRYABLE_STATUS.has(res.status)) break;
    } catch {
      // Fall through to next provider/key
    }
  }
  return FALLBACK_TEXT;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/chat' && request.method === 'POST') {
      let body: unknown;
      try {
        body = await request.json();
      } catch {
        return new Response('Invalid JSON body', { status: 400 });
      }

      const messages = sanitizeMessages((body as { messages?: unknown })?.messages);
      if (!messages) {
        return new Response(
          'Invalid messages: expected 1-6 items, role user/assistant, content 1-500 chars',
          { status: 400 }
        );
      }

      const reply = await getReply(env, messages);
      return Response.json({ reply });
    }

    return env.ASSETS.fetch(request);
  },
};
