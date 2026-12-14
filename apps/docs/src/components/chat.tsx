"use client";

import { AppShell, Avatar, Badge, Button, CopyButton, IconButton, ScrollArea, Sidebar, SidebarBrand, SidebarGroup, SidebarItem, Spinner, Status, Textarea, TopBar } from "tinyui-react";
import { ChartPanel, StackedColumns } from "tinyui-react/charts";
import { ArrowUp, ChartColumn, Clock, PenLine, RefreshCw, Send, Sparkles, Square, SquarePen, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react";

/* ---------- The answers ---------- made up. In your app they come from your model, and it says which of your components
 * to show under the words. */
type Answer = { ask: string; icon: LucideIcon; text: string; show?: () => ReactNode };
const ANSWERS: Record<string, Answer> = {
  late: { ask: "Which orders are late?", icon: Clock, text: "Three orders should have arrived by now. They all left with the same carrier on Tuesday, so it looks like one delayed truck. Nobody has asked about them yet.", show: () => <LateOrders /> },
  week: { ask: "How did we do this week?", icon: ChartColumn, text: "A good week: you sold for $18,420, which is 8% more than last week. Thursday was the best day, when the winter range went online.", show: () => <Week /> },
  reply: { ask: "Write a reply to Nora about her refund", icon: PenLine, text: "Here is a short one. I left out the order number, because she already has it in her email.", show: () => <Reply /> },
};
const UNKNOWN = "This is an example, so I only know the questions in a new chat. Connect your own model and I can answer this one too.";
const textOf = (about?: string) => (about ? ANSWERS[about].text : UNKNOWN);
const answerTo = (question: string) => Object.entries(ANSWERS).find(([, a]) => a.ask.toLowerCase() === question.trim().toLowerCase())?.[0];

/** `about` is the answer it gives, and `state` where it is: still being written, asked to stop, or stopped half way. */
type Message = { id: number; who: "you" | "it"; text: string; about?: string; state?: "writing" | "stopping" | "stopped" };
type Chat = { id: number; title: string; messages: Message[] };
const past = (id: number, key: string): Chat => ({ id, title: ANSWERS[key].ask, messages: [{ id: id * 100, who: "you", text: ANSWERS[key].ask }, { id: id * 100 + 1, who: "it", text: ANSWERS[key].text, about: key }] });

/** A chat with an assistant that answers with words and with working components. */
export function Chat() {
  const [chats, setChats] = useState<Chat[]>([past(1, "late"), past(2, "week")]);
  const [open, setOpen] = useState(1);
  const next = useRef(1000);
  const chat = chats.find((c) => c.id === open);
  const writing = chat?.messages.some((m) => m.state === "writing" || m.state === "stopping");
  const change = (id: number, to: (m: Message[]) => Message[]) => setChats((all) => all.map((c) => (c.id === id ? { ...c, messages: to(c.messages) } : c)));

  const ask = (text: string) => {
    const key = answerTo(text);
    const pair: Message[] = [{ id: next.current++, who: "you", text }, { id: next.current++, who: "it", text: textOf(key), about: key, state: "writing" }];
    if (chat) return change(chat.id, (m) => [...m, ...pair]);
    const id = next.current++;
    setChats([{ id, title: text, messages: pair }, ...chats]);
    setOpen(id);
  };
  const edit = (id: number, to: Partial<Message>) => change(open, (all) => all.map((m) => (m.id === id ? { ...m, ...to } : m)));
  const stop = () => change(open, (all) => all.map((m) => (m.state === "writing" ? { ...m, state: "stopping" } : m)));

  return (
    <AppShell
      sidebar={
        <Sidebar
          label="Chats"
          header={
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <SidebarBrand logo={<Link href="/components" className="focus-ring rounded-chip"><img src="/icon.svg" alt="Back to all components" className="size-5 rounded-chip" /></Link>} name="Northlane" />
              <Button icon={SquarePen} className="w-full" onClick={() => setOpen(0)}>New chat</Button>
            </>
          }
        >
          <SidebarGroup label="Today">
            {chats.map((c) => <SidebarItem key={c.id} href={`#chat-${c.id}`} label={c.title} selected={c.id === open} onClick={(e) => { e.preventDefault(); setOpen(c.id); }} />)}
          </SidebarGroup>
        </Sidebar>
      }
    >
      <TopBar title={chat?.title ?? "New chat"}><IconButton icon={SquarePen} label="New chat" onClick={() => setOpen(0)} className="md:hidden" /></TopBar>
      {chat ? (
        // The other way round, so the newest words are always in view and the first ones scroll off the top.
        <ScrollArea key={chat.id} className="min-h-0 flex-1" view="flex flex-col-reverse px-5 pt-8 pb-6">
          <ol aria-label="Messages" className="mx-auto mb-auto grid w-full max-w-2xl grid-cols-1 gap-8">
            {chat.messages.map((m, i) =>
              m.who === "you" ? (
                <li key={m.id} className="max-w-[85%] animate-fade justify-self-end rounded-dialog bg-field px-4 py-2.5 text-[15px] leading-6 text-ink"><span className="sr-only">You: </span>{m.text}</li>
              ) : (
                <Written key={m.id} message={m} last={i === chat.messages.length - 1} onDone={(half) => edit(m.id, half === undefined ? { state: undefined } : { state: "stopped", text: half })} onAgain={() => edit(m.id, { id: next.current++, text: textOf(m.about), state: "writing" })} />
              ),
            )}
          </ol>
        </ScrollArea>
      ) : (
        <div className="mx-auto flex min-h-0 w-full max-w-2xl flex-1 animate-fade flex-col justify-end px-5 pb-6">
          <h2 className="mb-6 type-lead text-ink-strong">Good morning, Ines. <span className="text-ink-3">What do you want to know?</span></h2>
          <ul className="grid border-t border-line">
            {Object.entries(ANSWERS).map(([key, { ask: question, icon: Icon }]) => (
              <li key={key} className="border-b border-line">
                <button type="button" onClick={() => ask(question)} className="focus-ring-in flex h-11 w-full items-center gap-3 text-left type-control text-ink transition-colors hover:text-ink-strong"><Icon aria-hidden className="size-4 text-ink-3" strokeWidth={1.75} />{question}</button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Composer key={`write-${open}`} busy={writing} onSend={ask} onStop={stop} />
    </AppShell>
  );
}

/** An answer. While it is new the words come in one after the other, then what belongs to it. */
function Written({ message, last, onDone, onAgain }: { message: Message; last: boolean; onDone: (half?: string) => void; onAgain: () => void }) {
  const words = message.text.split(" ");
  const [count, setCount] = useState(message.state === "writing" ? 0 : words.length);
  const writing = message.state === "writing" || message.state === "stopping";
  const stopping = message.state === "stopping";
  const done = useEffectEvent(onDone);
  const total = words.length;
  useEffect(() => {
    if (!writing) return;
    // Stopped half way: what was there stays.
    if (stopping) return done(message.text.split(" ").slice(0, count).join(" "));
    // It looks things up first. After that, about as fast as you read.
    const timer = setTimeout(() => (count < total ? setCount(count + 1) : done()), count === 0 ? 900 : 45);
    return () => clearTimeout(timer);
  }, [writing, stopping, count, total, message.text]);
  return (
    <li aria-busy={writing} className="grid grid-cols-[24px_minmax(0,1fr)] gap-3">
      <span aria-hidden className="grid size-6 place-items-center rounded-full border border-line-strong text-ink">{writing && count === 0 ? <Spinner /> : <Sparkles className="size-3.5" strokeWidth={1.75} />}</span>
      <div className="min-w-0">
        <p aria-hidden={writing} className="text-[15px] leading-6 text-pretty text-ink">{!message.text ? <span className="text-ink-3">You stopped this answer</span> : count === 0 ? <span className="text-ink-3">Looking through your orders</span> : words.slice(0, count).map((w, i) => <span key={i} className={writing ? "animate-fade" : undefined}>{w} </span>)}</p>
        {/* Read out once, when it is finished. Word by word is impossible to follow. */}
        <p aria-live="polite" className="sr-only">{!writing && message.id >= 1000 && message.text}</p>
        {!writing && (
          <div className="animate-fade">
            {message.about && message.state !== "stopped" && <div className="mt-4">{ANSWERS[message.about].show?.()}</div>}
            <div className="mt-3 -ml-1.5 flex gap-1">
              <CopyButton value={message.text} label="Copy the answer" className="mr-0!" />
              {last && <IconButton icon={RefreshCw} label="Answer again" onClick={onAgain} />}
            </div>
          </div>
        )}
      </div>
    </li>
  );
}

function Composer({ busy, onSend, onStop }: { busy?: boolean; onSend: (text: string) => void; onStop: () => void }) {
  const [text, setText] = useState("");
  const send = () => {
    if (!text.trim() || busy) return;
    onSend(text.trim());
    setText("");
  };
  return (
    <form onSubmit={(e) => { e.preventDefault(); send(); }} className="mx-auto w-full max-w-2xl shrink-0 px-5 pb-5">
      <div className="focus-ring-within flex items-end gap-2 rounded-dialog border border-line-strong p-2 pl-4">
        <textarea
          aria-label="Your question"
          placeholder="Ask about your store"
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            // Enter sends. Not while a keyboard for Japanese or Chinese is still picking a character.
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send();
            }
          }}
          className="field-sizing-content max-h-40 min-h-8 flex-1 resize-none bg-transparent py-1 text-[15px] leading-6 text-ink outline-none placeholder:text-ink-3"
        />
        {busy ? (
          <Button size="lg" icon={Square} onClick={onStop}>Stop</Button>
        ) : (
          <Button type="submit" size="lg" variant="primary" icon={ArrowUp} disabled={!text.trim()}>Send</Button>
        )}
      </div>
    </form>
  );
}

/* ---------- What the answers show ---------- */
const LATE = [["Nora Lind", "Oslo", "2 days"], ["Kofi Mensah", "Ghent", "2 days"], ["Lena Vogt", "Bremen", "1 day"]];
function LateOrders() {
  const [sent, setSent] = useState(false);
  return (
    <div className="overflow-hidden rounded-panel border border-line">
      <ul>
        {LATE.map(([name, city, late]) => (
          <li key={name} className="flex h-12 items-center gap-3 border-b border-line px-4 type-control text-ink"><Avatar name={name} size="sm" />{name}<span className="text-ink-3">{city}</span><span className="ml-auto">{sent ? <Status tone="good">Written to</Status> : <Badge tone="warn">{late} late</Badge>}</span></li>
        ))}
      </ul>
      <div className="flex h-13 items-center justify-between gap-4 bg-canvas px-4">
        <p className="type-text text-ink-2">{sent ? "They know, and they get the new date." : "Say sorry before they ask?"}</p>
        <Button icon={sent ? undefined : Send} onClick={() => setSent(!sent)}>{sent ? "Undo" : "Write to all three"}</Button>
      </div>
    </div>
  );
}

const DAYS = [["Mon", 2140], ["Tue", 1980], ["Wed", 2460], ["Thu", 4310], ["Fri", 3120], ["Sat", 2580], ["Sun", 1830]] as const;
const Week = () => (
  <div className="overflow-hidden rounded-panel border border-line">
    <ChartPanel title="Sales by day" table={{ head: ["Day", "Sales"], rows: DAYS.map(([day, n]) => [day, `$${n.toLocaleString("en-US")}`]) }}>
      <StackedColumns series={[{ name: "Sales" }]} data={DAYS.map(([label, n]) => ({ label, values: [n] }))} style={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} height={180} />
    </ChartPanel>
  </div>
);

function Reply() {
  const [text, setText] = useState("Hi Nora,\n\nYour refund of $86 is on its way. It can take up to three working days to show in your account.\n\nSorry that the bowl arrived broken. Ines");
  const [sent, setSent] = useState(false);
  return (
    <div>
      <Textarea aria-label="The reply to Nora" value={text} readOnly={sent} onChange={(e) => setText(e.target.value)} className="min-h-44! text-[14px]! leading-[21px]!" />
      <div className="mt-3 flex items-center gap-3">{sent ? <Status tone="good">Sent to Nora</Status> : <Button icon={Send} onClick={() => setSent(true)}>Send to Nora</Button>}</div>
    </div>
  );
}
