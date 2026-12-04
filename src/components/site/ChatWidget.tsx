import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import ReactMarkdown from "react-markdown";
import { MessageCircle, Ruler, Send, X } from "lucide-react";
import { chatTurn } from "@/lib/chat.functions";
import { getCatalogueModel, MSG, waLink } from "@/lib/catalogue";
import { Button } from "@/components/ui/button";

type Message = { role: "user" | "assistant"; content: string };
type Lead = { name: string; contact: string; reason: string; size: string };

const FIT_EVENT = "terrier:check-fit";
const SEEN_GREETING = "terrier-assist-greeting-seen";
const GREETING: Message = {
  role: "assistant",
  content:
    "Hi, I’m **Terrier Assist**. I can help you find a size to try, compare prices and equipment, explain personalisation, or tell you about the Terrier 29 performance MTB.",
};
const FIT_QUESTION =
  "Who’s riding? Tell me their **height and barefoot inseam in cm** and how confidently they ride. If they already have a bike, what wheel size is it and how does it fit? You can also tell me your budget in rand.";
const STARTERS = [
  "Help me choose a size",
  "Compare a cheaper size",
  "What can I personalise?",
] as const;

export function AskForFitButton({
  sizeSlug = "",
  label = "Find my fit",
}: {
  sizeSlug?: string;
  label?: string;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      className="min-h-12 rounded-full px-5 font-bold"
      onClick={() => window.dispatchEvent(new CustomEvent(FIT_EVENT, { detail: sizeSlug }))}
    >
      <Ruler aria-hidden /> {label}
    </Button>
  );
}

function rememberGreeting() {
  try {
    sessionStorage.setItem(SEEN_GREETING, "yes");
  } catch {
    // The widget remains usable if the browser disables storage.
  }
}

function conversationWindow(history: Message[]) {
  const recent: Message[] = [];
  let remaining = 16000;
  for (const message of history.slice(1).slice(-30).reverse()) {
    const content = message.content.slice(0, 2000).trim();
    if (content.length > remaining) break;
    if (!content) continue;
    recent.push({ ...message, content });
    remaining -= content.length;
  }
  return recent.reverse();
}

export function ChatWidget() {
  const [view, setView] = useState<"closed" | "welcome" | "chat">("closed");
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [lead, setLead] = useState<Lead>({ name: "", contact: "", reason: "", size: "" });
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const send = useServerFn(chatTurn);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const greeted = useRef(false);
  const sending = useRef(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (greeted.current) return;
      try {
        if (sessionStorage.getItem(SEEN_GREETING)) return;
      } catch {
        // Continue without storage.
      }
      rememberGreeting();
      setView("welcome");
    }, 3500);

    function handleFit(event: Event) {
      const slug = (event as CustomEvent<string>).detail;
      const product = getCatalogueModel(slug);
      const question = product ? `Help me check the fit of the ${product.name}.` : STARTERS[0];
      greeted.current = true;
      rememberGreeting();
      setView("chat");

      if (sending.current) return;
      setLead((previous) => ({ ...previous, reason: "sizing", size: product?.slug ?? "" }));
      setMessages((previous) => [
        ...previous,
        { role: "user", content: question },
        { role: "assistant", content: FIT_QUESTION },
      ]);
    }

    window.addEventListener(FIT_EVENT, handleFit);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener(FIT_EVENT, handleFit);
    };
  }, []);

  useEffect(() => {
    if (view === "chat") inputRef.current?.focus();
  }, [view]);

  useEffect(() => {
    const transcript = transcriptRef.current;
    if (transcript) transcript.scrollTop = transcript.scrollHeight;
  }, [messages, busy, view]);

  function openChat() {
    greeted.current = true;
    rememberGreeting();
    setView("chat");
  }

  function closeChat() {
    const restoreFocus = view === "chat" || document.activeElement?.closest("#terrier-welcome");
    greeted.current = true;
    rememberGreeting();
    setView("closed");
    if (restoreFocus) window.requestAnimationFrame(() => launcherRef.current?.focus());
  }

  async function submit(value = input) {
    const text = value.trim();
    if (!text || sending.current) return;
    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    sending.current = true;
    setBusy(true);
    try {
      const result = await send({ data: { messages: conversationWindow(next) } });
      setMessages([
        ...next,
        { role: "assistant", content: result.ok ? result.reply : result.error },
      ]);
      if (result.ok) {
        setLead((previous) => ({
          name: result.name || previous.name,
          contact: result.contact || previous.contact,
          reason: result.reason || previous.reason,
          size: result.reason === "performance MTB" ? "" : result.size || previous.size,
        }));
      }
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "I couldn’t send that message. You can continue with the team on WhatsApp.",
        },
      ]);
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }

  function startTopic(topic: (typeof STARTERS)[number]) {
    if (topic === STARTERS[2]) {
      void submit(topic);
      return;
    }
    setLead((previous) => ({ ...previous, reason: "sizing" }));
    setMessages([
      ...messages,
      { role: "user", content: topic },
      {
        role: "assistant",
        content:
          topic === STARTERS[0]
            ? FIT_QUESTION
            : "Which Terrier are you looking at, and what’s your budget in rand? Tell me what the rider is on now and how it fits, plus their height and barefoot inseam if you have them. I can help compare a smaller size that might still fit today.",
      },
    ]);
    inputRef.current?.focus();
  }

  const product = getCatalogueModel(lead.size);
  const performanceEnquiry = lead.reason === "performance MTB";
  const enquiry = [
    performanceEnquiry ? MSG.performance29 : "Hello VaVa Voom Cycles,",
    lead.name && `My name is ${lead.name}.`,
    !performanceEnquiry &&
      (lead.reason
        ? `I’m enquiring about ${lead.reason}.`
        : "I’d like to enquire about the Terrier range."),
    !performanceEnquiry && product && `Model of interest: ${product.name}.`,
    lead.contact && `My contact: ${lead.contact}.`,
    "(Continued from Terrier Assist.)",
  ]
    .filter(Boolean)
    .join(" ");

  if (view !== "chat") {
    return (
      <div className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        {view === "welcome" && (
          <aside
            id="terrier-welcome"
            aria-label="Terrier Assist welcome"
            className="w-78 max-w-full rounded-2xl border border-primary/40 bg-card p-4 shadow-2xl"
            onKeyDown={(event) => {
              if (event.key === "Escape") closeChat();
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <p role="status" className="pt-1">
                <strong className="block font-display text-base">Hi, I’m Terrier Assist.</strong>
                <span className="mt-1 block text-sm text-muted-foreground">
                  I can help with fit, prices, budget options and personalisation.
                </span>
              </p>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Dismiss Terrier Assist welcome"
                className="size-10 shrink-0 rounded-full"
                onClick={closeChat}
              >
                <X aria-hidden />
              </Button>
            </div>
            <Button type="button" onClick={openChat} className="mt-3 min-h-11 rounded-full">
              Start a chat
            </Button>
          </aside>
        )}
        <Button
          type="button"
          ref={launcherRef}
          onClick={openChat}
          className="min-h-12 rounded-full px-4 font-bold shadow-lg"
        >
          <MessageCircle aria-hidden /> Terrier Assist
        </Button>
      </div>
    );
  }

  return (
    <section
      role="dialog"
      aria-labelledby="terrier-chat-title"
      className="fixed inset-x-3 bottom-3 z-50 flex max-h-[min(84dvh,42rem)] flex-col overflow-hidden rounded-2xl border border-primary/35 bg-card shadow-2xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-106"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeChat();
      }}
    >
      <header className="flex shrink-0 items-center justify-between gap-3 border-b bg-background p-3 sm:p-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            <MessageCircle className="size-5" aria-hidden />
          </span>
          <div>
            <h2 id="terrier-chat-title" className="text-base font-extrabold">
              Terrier Assist
            </h2>
            <p className="text-xs text-muted-foreground">AI showroom guide</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          type="button"
          onClick={closeChat}
          aria-label="Close chat"
          className="size-11 shrink-0 rounded-full"
        >
          <X aria-hidden />
        </Button>
      </header>
      <div
        ref={transcriptRef}
        role="log"
        aria-label="Conversation"
        className="min-h-16 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 text-sm sm:p-5"
      >
        {messages.map((message, index) =>
          message.role === "user" ? (
            <div
              key={index}
              className="ml-auto w-fit max-w-[90%] rounded-xl bg-primary/12 px-3 py-2 [overflow-wrap:anywhere]"
            >
              {message.content}
            </div>
          ) : (
            <div
              key={index}
              className="max-w-[96%] rounded-xl bg-background px-3 py-2 [overflow-wrap:anywhere] [&_a]:text-primary [&_a]:underline [&_p]:my-1 [&_ul]:list-disc [&_ul]:pl-4"
            >
              <ReactMarkdown
                urlTransform={(url) =>
                  url === "/range" ||
                  url === "/terrier-29" ||
                  (url.startsWith("/range/") && getCatalogueModel(url.slice(7)))
                    ? url
                    : ""
                }
              >
                {message.content}
              </ReactMarkdown>
            </div>
          ),
        )}
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2">
            {STARTERS.map((topic) => (
              <Button
                key={topic}
                type="button"
                variant="outline"
                onClick={() => startTopic(topic)}
                className="min-h-11 rounded-full px-3 text-xs"
              >
                {topic}
              </Button>
            ))}
          </div>
        )}
        {busy && <p className="text-xs text-muted-foreground">Terrier Assist is typing…</p>}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
        className="flex shrink-0 items-end gap-2 border-t px-3 pt-3 sm:px-4"
      >
        <textarea
          ref={inputRef}
          rows={1}
          value={input}
          maxLength={2000}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              void submit();
            }
          }}
          placeholder="Ask about fit, budget or a model…"
          aria-label="Message"
          className="field-sizing-content max-h-24 min-h-11 min-w-0 flex-1 resize-none rounded-xl border bg-background px-3 py-2 text-base"
        />
        <Button
          type="submit"
          size="icon"
          disabled={busy || !input.trim()}
          aria-label="Send message"
          className="size-11 shrink-0 rounded-full"
        >
          <Send aria-hidden />
        </Button>
      </form>
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 px-4 py-1.5 text-xs">
        <a
          href={waLink(enquiry)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary hover:underline"
        >
          <MessageCircle className="size-4" aria-hidden /> Continue on WhatsApp
        </a>
        <a
          href="/privacy"
          className="inline-flex min-h-11 items-center text-muted-foreground hover:underline"
        >
          Chat privacy
        </a>
      </div>
    </section>
  );
}
