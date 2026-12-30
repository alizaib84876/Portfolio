import { AssistantCharacter } from "./AssistantCharacter";
import { Icon } from "./Icon";
import { useEffect, useId, useRef, useState } from "react";
import { profile } from "../data";

import { readSession, saveSession, sessionReply, type Turn } from "../chat/session";

const STARTERS = [
  "What roles is Ali looking for?",
  "How does DyslexAI recognize handwriting?",
  "What did Ali build at Al-Hafiz Protein Farms?",
  "Which project shows Ali’s MLOps work?",
];

function MessageText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]+)/g);
  return parts.map((part, index) =>
    part.startsWith("http") ? (
      <a key={index} href={part.replace(/[.,]$/, "")} target="_blank" rel="noreferrer">
        {part}
      </a>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

export function ChatWidget() {
  const titleId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [turns, setTurns] = useState<Turn[]>(readSession);

  useEffect(() => saveSession(turns), [turns]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      trigger.current?.focus({preventScroll:true});
    };
  }, [open]);

  useEffect(() => {
    const thread = threadRef.current;
    if (thread) thread.scrollTop = thread.scrollHeight;
  }, [turns, pending, open]);

  async function ask(text: string) {
    const question = text.trim();
    if (!question || pending) return;
    const history = [...turns, { role: "user" as const, content: question }];
    setDraft("");
    const local = sessionReply(question, turns);
    if (local) {
      setTurns([...history, { role: "assistant", content: local }]);
      return;
    }
    setTurns(history);
    setPending(true);
    try {
      const response = await fetch("/.netlify/functions/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(-16).map((turn) => ({ role: turn.role, content: turn.content })),
        }),
      });
      const payload = (await response.json()) as { reply?: string; error?: string };
      const answer = payload.reply || payload.error || `Contact Ali at ${profile.email}.`;
      setTurns([...history, { role: "assistant", content: answer }]);
    } catch {
      setTurns([
        ...history,
        { role: "assistant", content: `I could not reach the chat. Email ${profile.email}.` },
      ]);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="chat-dock">
      {open ? (
        <section className="chat-panel" role="dialog" aria-modal="false" aria-labelledby={titleId}>
          <header className="chat-head">
            <AssistantCharacter thinking={pending} listening={Boolean(draft.trim())}/>
            <div>
              <h2 id={titleId}>Ali’s AI assistant</h2>
              <div className="chat-kicker">Portfolio Q&amp;A</div>
            </div>
            <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
              ×
            </button>
          </header>
          <div className="chat-thread" role="log" aria-label="Chat messages" ref={threadRef}>
            {turns.length === 0 ? (
              <div className="chat-empty">
                <p>Hi, I’m Ali’s AI assistant. What would you like to know about his work?</p>
                <div className="chat-starters">
                  {STARTERS.map((prompt) => (
                    <button key={prompt} type="button" onClick={() => ask(prompt)}>
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              turns.map((turn, index) => (
                <p key={`${turn.role}-${index}`} className={`chat-msg ${turn.role}`}>
                  <MessageText text={turn.content} />
                </p>
              ))
            )}
            {pending ? <p className="chat-msg assistant pending">Thinking...</p> : null}
          </div>
          {turns.length > 0 && <button type="button" className="chat-clear" disabled={pending}
            onClick={() => { setTurns([]); setDraft(""); inputRef.current?.focus(); }}>
            Clear chat
          </button>}
          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              void ask(draft);
            }}
          >
            <label className="sr-only" htmlFor="chat-question">
              Question about Muhammad Ali Zaib
            </label>
            <textarea
              id="chat-question"
              ref={inputRef}
              rows={2}
              maxLength={600}
              value={draft}
              placeholder="Ask about Ali…"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void ask(draft);
                }
              }}
            />
            <button type="submit" disabled={pending || !draft.trim()}>
              Send
            </button>
          </form>
        </section>
      ) : null}
      <button
        type="button"
        ref={trigger}
        className="chat-launcher"
        title={open ? "Close chat" : "Ask Ali’s AI assistant"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <Icon name="close"/> : <AssistantCharacter/>}
        <span className="sr-only">{open ? "Close chat" : "Ask Ali’s AI assistant"}</span>
      </button>
    </div>
  );
}
