"use client";

import { Ring, TaskList, type Task } from "@tinyui/react";
import { useState } from "react";

const TASKS: Task[] = [
  { id: "1", label: "Connect your bank", done: true },
  { id: "2", label: "Check the delivery prices", note: "Today" },
  { id: "3", label: "Write a returns page", note: "Today" },
  { id: "4", label: "Invite the rest of the team", note: "Fri" },
  { id: "5", label: "Order something as a test", note: "Fri" },
];

export function Basic() {
  const [tasks, setTasks] = useState(TASKS);
  return (
    <div className="w-full max-w-sm">
      <p className="mb-3 flex items-center gap-3 type-control text-ink-strong"><Ring value={tasks.filter((t) => t.done).length} max={tasks.length} label="Tasks done" tone="good" />Before you open</p>
      <TaskList label="Before you open" tasks={tasks} onToggle={(id, done) => setTasks((all) => all.map((t) => (t.id === id ? { ...t, done } : t)))} onAdd={(label) => setTasks((all) => [...all, { id: crypto.randomUUID(), label }])} />
    </div>
  );
}
