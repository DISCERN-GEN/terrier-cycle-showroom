import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import ReactMarkdown from "react-markdown";
import { MessageCircle, Send, X } from "lucide-react";
import emblem from "@/assets/vavavoom-bulldog-emblem.png.asset.json";
import { chatTurn } from "@/lib/chat.functions";
import { waLink } from "@/lib/catalogue";
import { Button } from "@/components/ui/button";

type Msg = { role: "user" | "assistant"; content: string };
type Lead = { name: string; contact: string; reason: string; size: string };

const GREETING: Msg = { role: "assistant", content: "Hi, I'm **Terrier Assist**. Ask me about the Terrier range, the new 29-inch performance MTB, sizing or personalisation. Who am I chatting with?" };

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
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-center gap-3 md:bottom-6 md:right-6 md:gap-4">
        <Button asChild variant="ghost" className="orb-3d size-12 rounded-full p-0 text-arctic [--orb:var(--whatsapp)] [animation-delay:-1.6s] md:size-14 [&_svg]:size-6"><a href={waLink("Hello VaVa Voom Cycles, I would like to enquire about your Terrier bicycle range.")} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp">
          <svg viewBox="0 0 24 24" className="icon-depth" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>
        </a></Button>
        <Button variant="ghost" type="button" onClick={() => setOpen(true)} aria-label="Open Terrier Assist chat" title="Ask Terrier Assist" className="orb-3d size-14 rounded-full p-0 text-primary-foreground [--orb:var(--primary)] md:size-16 [&_svg]:size-7">
          <MessageCircle className="icon-depth" strokeWidth={2.4} aria-hidden />
        </Button>
      </div>
    );

  return (
    <div role="dialog" aria-label="Terrier Assist chat" className="fixed inset-x-4 bottom-4 z-50 flex max-h-[85dvh] flex-col overflow-hidden rounded-md border border-border bg-card shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[420px]">
      <div className="flex items-center gap-3 border-b border-border bg-background p-4">
        <img src={emblem.url} alt="" className="hidden h-8 w-auto sm:block" />
        <div className="min-w-0 flex-1">
          <p className="font-display font-bold uppercase">Terrier Assist</p>
          <p className="mt-1 text-[0.65rem] text-muted-foreground">AI assistant · confirm details on WhatsApp</p>
        </div>
        <Button variant="ghost" size="icon" type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="shrink-0"><X /></Button>
      </div>
      <div className="min-h-32 flex-1 space-y-5 overflow-y-auto p-5 text-sm leading-relaxed">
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
      <Button asChild variant="outline" className="mx-4 mb-3 min-h-11 shrink-0 border-primary text-xs font-bold text-primary"><a href={waLink(waText)} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="size-4" aria-hidden /> Continue on WhatsApp
      </a></Button>
      <p className="px-4 pb-4 text-[0.68rem] leading-relaxed text-muted-foreground">AI replies can be wrong — confirm prices and details with us. Please don't share ID, bank or card details. Chats aren't saved. <a href="/privacy" className="underline">Privacy</a></p>
      <form onSubmit={(e) => { e.preventDefault(); void submit(); }} className="flex items-end gap-3 border-t border-border p-4">
        <textarea ref={inputRef} rows={1} value={input} maxLength={2000} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void submit(); } }} placeholder="Ask about sizes, prices, upgrades…" aria-label="Message" className="min-h-10 flex-1 resize-none border border-input bg-background px-3 py-2 text-sm outline-hidden focus:border-primary" />
        <Button type="submit" size="icon" disabled={busy || !input.trim()} aria-label="Send message" className="size-10 shrink-0"><Send /></Button>
      </form>
    </div>
  );
}
