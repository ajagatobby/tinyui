"use client";

import { AvatarGroup, Badge, Board, type BoardColumn, type Hue } from "@tinyui/react";
import { useState } from "react";

type Card = { id: string; column: string; title: string; area: string; hue: Hue; due: string; people: string[] };

const COLUMNS: BoardColumn[] = [{ value: "todo", title: "To do" }, { value: "doing", title: "Doing", tone: "fair" }, { value: "check", title: "To check", tone: "warn" }, { value: "done", title: "Done", tone: "good" }];
const CARDS: Card[] = [
  { id: "1", column: "todo", title: "Photos for the winter range", area: "Catalogue", hue: 5, due: "16 Dec", people: ["Priya Nair"] },
  { id: "2", column: "todo", title: "Ask Halden for new opening hours", area: "Stores", hue: 1, due: "17 Dec", people: ["Tom Okafor", "Ines Moreau"] },
  { id: "3", column: "todo", title: "Gift cards in two currencies", area: "Payments", hue: 3, due: "20 Dec", people: ["Kofi Mensah"] },
  { id: "4", column: "doing", title: "Same day payouts for everyone", area: "Payments", hue: 3, due: "15 Dec", people: ["Lena Vogt", "Kofi Mensah"] },
  { id: "5", column: "doing", title: "Shorter checkout on phones", area: "Checkout", hue: 6, due: "18 Dec", people: ["Sam Reyes"] },
  { id: "6", column: "check", title: "Return labels for Norway", area: "Shipping", hue: 2, due: "14 Dec", people: ["Ines Moreau"] },
  { id: "7", column: "done", title: "Christmas delivery dates", area: "Shipping", hue: 2, due: "11 Dec", people: ["Priya Nair", "Tom Okafor"] },
];

export function Basic() {
  const [cards, setCards] = useState(CARDS);
  const move = (id: string, to: { column: string; index: number }) =>
    setCards((all) => {
      const rest = all.filter((c) => c.id !== id);
      const card = { ...all.find((c) => c.id === id)!, column: to.column };
      const column = rest.filter((c) => c.column === to.column);
      return [...rest.filter((c) => c.column !== to.column), ...column.slice(0, to.index), card, ...column.slice(to.index)];
    });
  return (
    <Board label="This week" className="w-full" columns={COLUMNS} cards={cards} onMove={move} name={(c) => c.title}>
      {(c) => (
        <div className="p-3">
          <p className="type-control leading-4.5! text-ink">{c.title}</p>
          <div className="mt-3 flex items-center gap-2 type-small text-ink-3"><Badge hue={c.hue}>{c.area}</Badge><span className="truncate">{c.due}</span><span className="ml-auto shrink-0"><AvatarGroup size="sm" people={c.people.map((name) => ({ name }))} /></span></div>
        </div>
      )}
    </Board>
  );
}
