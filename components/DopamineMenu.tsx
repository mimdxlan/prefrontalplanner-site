// components/DopamineMenu.tsx
"use client";

import useLocalStorage from "../utils/useLocalStorage";


type Reward = { id: string; text: string; ms: number };

const defaults: Reward[] = [
  { id: "stretch", text: "60-sec stretch + water", ms: 60_000 },
  { id: "song", text: "Listen to one song", ms: 180_000 },
  { id: "sun", text: "Step outside for sunlight", ms: 120_000 },
  { id: "snack", text: "Protein snack", ms: 180_000 },
];

export default function DopamineMenu() {
  const [rewards, setRewards] = useLocalStorage<Reward[]>("pp_rewards", defaults);
  const [text, setText] = useLocalStorage<string>("pp_rewardDraft", "");
  const [ms, setMs] = useLocalStorage<number>("pp_rewardMs", 120_000);

  function add() {
    const t = text.trim();
    if (!t) return;
    setRewards([{ id: crypto.randomUUID(), text: t, ms }, ...rewards]);
    setText("");
    setMs(120_000);
  }

  function claim(r: Reward) {
    // simple visual pulse “celebration”
    try {
      document.body.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.01)" }, { transform: "scale(1)" }],
        { duration: 300, easing: "ease-in-out" }
      );
    } catch {}
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border p-3">
        <div className="mb-2 text-sm font-medium">Add a tiny reward</div>
        <div className="flex flex-wrap items-end gap-2">
          <input
            className="min-w-[180px] flex-1 rounded-xl border px-3 py-2"
            placeholder="Tea break, 1 TikTok, 10 pushups…"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <label className="text-sm text-gray-600">
            Minutes:
            <input
              type="number"
              min={0.5}
              step={0.5}
              className="ml-2 w-20 rounded-md border px-2 py-1"
              value={ms / 60000}
              onChange={(e) => setMs(Number(e.target.value) * 60000)}
            />
          </label>
          <button onClick={add} className="rounded-xl bg-blue-600 px-3 py-2 text-white hover:bg-blue-700">
            Add
          </button>
        </div>
      </div>

      <ul className="space-y-2">
        {rewards.map((r) => (
          <li key={r.id} className="flex items-center justify-between rounded-xl border p-3">
            <div>
              <div className="font-medium">{r.text}</div>
              <div className="text-xs text-gray-500">{Math.round(r.ms / 60000 * 10) / 10} min</div>
            </div>
            <button
              onClick={() => claim(r)}
              className="rounded-xl border px-3 py-1.5 text-sm hover:bg-gray-50"
            >
              Claim
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
