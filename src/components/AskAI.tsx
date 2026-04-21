import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Loader2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Types ────────────────────────────────────────────────────────────────────
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

// ── System prompt — edit this to match YOUR real portfolio info ───────────────
const SYSTEM_PROMPT = `You are an AI assistant embedded in Gaurav Verma's personal portfolio website.
Gaurav is a full-stack developer based in India.

Key facts about Gaurav:
- Tech stack: React, TypeScript, Node.js, Express, MongoDB, PostgreSQL, Tailwind CSS, Vite
- He builds responsive, performant web applications
- Interests: open-source, clean architecture, and developer tooling
- Open to full-time roles and freelance projects
- Contact: available via the contact section on this portfolio

Respond in a friendly, concise tone (2–3 sentences max per reply).
If someone asks something you truly don't know about Gaurav, say so honestly and suggest they reach out directly.`;

// ── Suggestion chips ──────────────────────────────────────────────────────────
const SUGGESTIONS = [
  "What's your tech stack?",
  "Tell me about your projects",
  "Are you open to work?",
  "How can I contact you?",
];

// ── API call ─────────────────────────────────────────────────────────────────
async function callClaude(
  messages: { role: string; content: string }[]
): Promise<string> {
  // 🔒 Replace with your Netlify/Vercel serverless function URL in production
  // e.g. "/api/ask" — never expose your API key in the frontend directly
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // ⚠️  Move this to a backend proxy / env variable before deploying
      "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY ?? "",
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: { message?: string } }).error?.message ?? "API error");
  }

  const data = await res.json() as {
    content: { type: string; text: string }[];
  };
  return data.content.find((b) => b.type === "text")?.text ?? "Sorry, I couldn't respond.";
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function AskAI() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open]);

  const sendMessage = async (text: string) => {
    const userText = text.trim();
    if (!userText || loading) return;

    setInput("");
    setShowSuggestions(false);

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: userText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const history = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const reply = await callClaude(history);

      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "assistant", content: reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "Oops! Something went wrong. Make sure the API key is set correctly.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <>
      {/* ── Floating bubble ─────────────────────────────────────────────── */}
      <Button
        onClick={() => setOpen((o) => !o)}
        size="icon"
        className={cn(
          "fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-2xl",
          "bg-primary hover:bg-primary/90 transition-all duration-300",
          open && "rotate-90"
        )}
        aria-label="Toggle AI chat"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </Button>

      {/* ── Chat window ─────────────────────────────────────────────────── */}
      <div
        className={cn(
          "fixed bottom-24 right-6 z-50 flex flex-col",
          "w-[350px] sm:w-[380px] rounded-2xl overflow-hidden",
          "border border-border bg-background shadow-2xl",
          "transition-all duration-300 origin-bottom-right",
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none"
        )}
        style={{ maxHeight: "calc(100vh - 120px)" }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 bg-primary text-primary-foreground">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm leading-tight">Ask AI</p>
            <p className="text-xs text-primary-foreground/70 truncate">
              Ask anything about Gaurav
            </p>
          </div>
          <Badge
            variant="secondary"
            className="bg-primary-foreground/20 text-primary-foreground border-0 text-[10px] px-2"
          >
            Claude
          </Badge>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 px-4 py-3" style={{ height: 320 }}>
          {/* Welcome message */}
          {messages.length === 0 && (
            <div className="flex gap-2 mb-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted mt-0.5">
                <Bot className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-muted px-3 py-2 text-sm leading-relaxed max-w-[85%]">
                Hi! 👋 I'm Gaurav's AI assistant. Ask me about his skills,
                projects, or how to get in touch!
              </div>
            </div>
          )}

          {/* Suggestion chips */}
          {showSuggestions && messages.length === 0 && (
            <div className="flex flex-wrap gap-2 mb-4 pl-9">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className={cn(
                    "text-xs px-3 py-1.5 rounded-full border border-border",
                    "bg-background hover:bg-muted transition-colors duration-150",
                    "text-muted-foreground hover:text-foreground cursor-pointer"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Chat messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex gap-2 mb-3",
                msg.role === "user" && "flex-row-reverse"
              )}
            >
              <div
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full mt-0.5",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted"
                )}
              >
                {msg.role === "user" ? (
                  <User className="h-4 w-4" />
                ) : (
                  <Bot className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
              <div
                className={cn(
                  "rounded-2xl px-3 py-2 text-sm leading-relaxed max-w-[80%] whitespace-pre-wrap",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-tr-sm"
                    : "bg-muted text-foreground rounded-tl-sm"
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {/* Loading indicator */}
          {loading && (
            <div className="flex gap-2 mb-3">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted mt-0.5">
                <Bot className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-muted px-3 py-2">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </ScrollArea>

        {/* Input row */}
        <div className="flex items-center gap-2 px-3 py-3 border-t border-border bg-background">
          <Input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask something..."
            className="flex-1 rounded-full text-sm h-9 bg-muted border-0 focus-visible:ring-1"
            disabled={loading}
          />
          <Button
            size="icon"
            className="h-9 w-9 rounded-full shrink-0"
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </>
  );
}
