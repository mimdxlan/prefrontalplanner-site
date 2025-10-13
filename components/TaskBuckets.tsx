// components/TaskBuckets.tsx
"use client";

import { useMemo, useState } from "react";
import useLocalStorage from "../utils/useLocalStorage";


type Task = { id: string; text: string; done: boolean };
type Buckets = { now: Task[]; next: Task[]; later: Task[] };

const empty: Buckets = { now: [], next: [], later: [] };

export default function TaskBuckets() {
  const [buckets, setBuckets] = useLocalStorage<Buckets>("pp_buckets", empty);
  const [draft, setDraft] = useState({ now: "", next: "", later: "" });

  function add(key: keyof Buckets) {
    const text = draft[key].trim();
    if (!text) return;
    const t: Task = { id: crypto.randomUUID(), text, done: false };
    setBuckets({ ...buckets, [key]: [t, ...buckets[key]] });
    setDraft({ ...draft, [key]: "" });
  }

  function toggle(key: keyof Buckets, id: string) {
    setBuckets({
      ...buckets,
      [key]: buckets[key].map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    });
  }

  function remove(key: keyof Buckets, id: string) {
    setBuckets({ ...buckets, [key]: buckets[key].filter((t) => t.id !== id) });
  }

  const remaining = useMemo(
    () => Object.values(buckets).flat().filter((t) => !t.done).length,
    [buckets]
  );

  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600">{remaining} remaining</div>
      <div className="grid gap-4 md:grid-cols-3">
        {(["now", "next", "later"] as (keyof Buckets)[]).map((key) => (
          <section key={key} className="rounded-xl border p-4">
            <h3 className="mb-3 font-semibold capitalize">{key}</h3>
            <div className="mb-3 flex gap-2">
              <input
                className="w-full rounded-xl border px-3 py-2"
                placeholder={key === "now" ? "Atomic action for next 10–20 min…" : "Queue a task…"}
                value={draft[key]}
                onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && add(key)}
              />
              <button onClick={() => add(key)} className="rounded-xl bg-blue-600 px-3 py-2 text-white hover:bg-blue-700">
                Add
              </button>
            </div>
            <ul className="space-y-2">
              {buckets[key].length === 0 && (
                <li className="rounded-xl border p-3 text-sm text-gray-500">No items.</li>
              )}
              {buckets[key].map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-3 rounded-xl border p-3">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={t.done}
                      onChange={() => toggle(key, t.id)}
                      className="h-4 w-4"
                    />
                    <span className={t.done ? "line-through text-gray-400" : ""}>{t.text}</span>
                  </label>
                  <button onClick={() => remove(key, t.id)} className="rounded-lg border px-2 py-1 hover:bg-gray-50 text-xs">
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
