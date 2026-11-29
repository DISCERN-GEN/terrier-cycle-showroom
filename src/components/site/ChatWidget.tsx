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
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-4">
        <a href={waLink("Hello VaVa Voom Cycles, I would like to enquire about your Terrier bicycle range.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className="orb-3d flex size-14 items-center justify-center text-arctic [--orb:oklch(0.68_0.17_150)] [animation-delay:-1.6s]">
          <svg viewBox="0 0 24 24" className="size-7 drop-shadow-[0_2px_2px_rgba(0,0,0,0.45)]" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>
        </a>
        <button type="button" onClick={() => setOpen(true)} aria-label="Open Terrier Assist chat" title="Ask Terrier Assist" className="orb-3d flex size-16 items-center justify-center text-primary-foreground [--orb:var(--primary)]">
          <MessageCircle className="size-8 drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)]" strokeWidth={2.4} aria-hidden />
        </button>
      </div>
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
      <p className="px-3 pb-2 text-[0.68rem] leading-snug text-muted-foreground">AI replies can be wrong — confirm prices and details with us. Please don't share ID, bank or card details. Chats aren't saved. <a href="/privacy" className="underline">Privacy</a></p>
      <form onSubmit={(e) => { e.preventDefault(); void submit(); }} className="flex items-end gap-2 border-t border-border p-3">
        <textarea ref={inputRef} rows={1} value={input} maxLength={2000} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void submit(); } }} placeholder="Ask about sizes, prices, upgrades…" aria-label="Message" className="min-h-10 flex-1 resize-none border border-input bg-background px-3 py-2 text-sm outline-hidden focus:border-primary" />
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="flex size-10 shrink-0 items-center justify-center bg-primary text-primary-foreground disabled:opacity-40"><Send className="size-4" /></button>
      </form>
    </div>
  );
}
