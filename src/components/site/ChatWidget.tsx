import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import ReactMarkdown from "react-markdown";
import { MessageCircle, Send, X } from "lucide-react";
import emblem from "@/assets/vavavoom-bulldog-emblem.png.asset.json";
import { chatTurn } from "@/lib/chat.functions";
import { waLink } from "@/lib/catalogue";

type Msg = { role: "user" | "assistant"; content: string };
type Lead = { name: string; contact: string; reason: string; size: string };

const GREETING: Msg = { role: "assistant", content: "Hi, I'm **Terrier Assist**. Ask me about sizes, base equipment, free personalisation or prices. Who am I chatting with?" };

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [lead, setLead] = useState<Lead>({ name: "", contact: "", reason: "", size: "" });
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const send = useServerFn(chatTurn);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (open && !busy) inputRef.current?.focus(); }, [open, busy]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages, busy]);

  async function submit() {
    const text = input.trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const r = await send({ data: { messages: next.slice(1).slice(-30) } });
      if (r.ok) {
        setMessages([...next, { role: "assistant", content: r.reply }]);
        setLead((l) => ({ name: r.name || l.name, contact: r.contact || l.contact, reason: r.reason || l.reason, size: r.size || l.size }));
      } else setMessages([...next, { role: "assistant", content: r.error }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Something went wrong. Please continue on WhatsApp." }]);
    } finally {
      setBusy(false);
    }
  }

  const waText = [
    "Hello VaVa Voom Cycles,",
    lead.name && `my name is ${lead.name}.`,
    lead.reason ? `I'm enquiring about: ${lead.reason}.` : "I'd like to enquire about the Terrier range.",
    lead.size && `Size of interest: Terrier ${lead.size}.`,
    lead.contact && `My contact: ${lead.contact}.`,
    "(Continued from the website chat.)",
  ].filter(Boolean).join(" ");

  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-primary px-4 py-3 text-sm font-bold uppercase tracking-wider text-primary-foreground shadow-lg hover:bg-primary/85" aria-label="Open Terrier Assist chat">
        <MessageCircle className="size-5" aria-hidden /> Ask Terrier Assist
      </button>
    );

  return (
    <div role="dialog" aria-label="Terrier Assist chat" className="fixed inset-x-3 bottom-3 z-50 flex max-h-[80vh] flex-col border border-border bg-card shadow-2xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px]">
      <div className="flex items-center gap-3 border-b border-border bg-background p-3">
        <img src={emblem.url} alt="" className="h-8 w-auto" />
        <div className="min-w-0 flex-1">
          <p className="font-display font-bold uppercase">Terrier Assist</p>
          <p className="eyebrow !text-[0.6rem]">AI assistant · confirm details on WhatsApp</p>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="p-1 hover:text-primary"><X className="size-5" /></button>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="ml-auto w-fit max-w-[85%] bg-arctic px-3 py-2 text-arctic-foreground">{m.content}</div>
          ) : (
            <div key={i} className="prose prose-sm max-w-[95%] text-foreground [&_a]:text-primary [&_p]:my-1 [&_ul]:my-1 [&_ul]:list-disc [&_ul]:pl-4"><ReactMarkdown>{m.content}</ReactMarkdown></div>
          ),
        )}
        {busy && <p className="eyebrow animate-pulse">Terrier Assist is typing…</p>}
        <div ref={endRef} />
      </div>
      <a href={waLink(waText)} target="_blank" rel="noopener noreferrer" className="mx-3 mb-2 flex items-center justify-center gap-2 border border-primary py-2 text-xs font-bold uppercase tracking-wider text-primary hover:bg-primary hover:text-primary-foreground">
        <MessageCircle className="size-4" aria-hidden /> Continue on WhatsApp
      </a>
      <form onSubmit={(e) => { e.preventDefault(); void submit(); }} className="flex items-end gap-2 border-t border-border p-3">
        <textarea ref={inputRef} rows={1} value={input} maxLength={2000} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void submit(); } }} placeholder="Ask about sizes, prices, upgrades…" aria-label="Message" className="min-h-10 flex-1 resize-none border border-input bg-background px-3 py-2 text-sm outline-hidden focus:border-primary" />
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="flex size-10 shrink-0 items-center justify-center bg-primary text-primary-foreground disabled:opacity-40"><Send className="size-4" /></button>
      </form>
    </div>
  );
}
