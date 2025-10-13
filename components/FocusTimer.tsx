"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import useLocalStorage from "../utils/useLocalStorage";

function format(t: number) {
  const m = Math.floor(t / 60).toString().padStart(2, "0");
  const s = Math.floor(t % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function FocusTimer() {
  // settings
  const [focusMinutes, setFocusMinutes] = useLocalStorage<number>("pp_focusMinutes", 25);
  const [breakMinutes, setBreakMinutes] = useLocalStorage<number>("pp_breakMinutes", 5);
  const [autoStart, setAutoStart] = useLocalStorage<boolean>("pp_autoStart", true);

  // runtime state
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useLocalStorage<"focus" | "break">("pp_phase", "focus");
  const [seconds, setSeconds] = useLocalStorage<number>("pp_seconds", focusMinutes * 60);

  // interval ref (browser returns a number)
  const intervalRef = useRef<number | null>(null);

  // keep seconds in sync if durations/phase change (when not running)
  useEffect(() => {
    if (!isRunning) {
      setSeconds((phase === "focus" ? focusMinutes : breakMinutes) * 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusMinutes, breakMinutes, phase]);

  // tick
  useEffect(() => {
    if (!isRunning) return;
    intervalRef.current = window.setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    };
  }, [isRunning, setSeconds]);

  // phase transitions
  useEffect(() => {
    if (seconds >= 0) return;
    const next = phase === "focus" ? "break" : "focus";
    setPhase(next);
    setSeconds((next === "focus" ? focusMinutes : breakMinutes) * 60);
    notify(next === "focus" ? "Back to Focus" : "Break Time!", {
      body: next === "focus" ? "Set a tiny target. You’ve got this." : "Stand, sip water, breathe.",
    });
    if (!autoStart) setIsRunning(false);
    pulse();
  }, [seconds, phase, focusMinutes, breakMinutes, autoStart, setPhase, setSeconds]);

  const total = (phase === "focus" ? focusMinutes : breakMinutes) * 60;
  const percent = useMemo(() => Math.max(0, (1 - seconds / total) * 100), [seconds, total]);

  function start() {
    setIsRunning(true);
    requestNotificationPermission();
  }
  function pause() {
    setIsRunning(false);
  }
  function reset() {
    setIsRunning(false);
    setSeconds((phase === "focus" ? focusMinutes : breakMinutes) * 60);
  }
  function skip() {
    setSeconds(-1);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-sm uppercase tracking-wide text-gray-500">
            {phase === "focus" ? "Focus" : "Break"}
          </div>
          <div className="text-6xl font-bold tabular-nums">{format(seconds)}</div>
        </div>
        <svg viewBox="0 0 120 120" className="h-24 w-24 -rotate-90">
          <circle cx="60" cy="60" r="54" className="fill-none stroke-gray-200" strokeWidth="12" />
          <circle
            cx="60"
            cy="60"
            r="54"
            className="fill-none stroke-current text-blue-600 transition-all"
            strokeDasharray={`${Math.PI * 2 * 54}`}
            strokeDashoffset={`${((100 - percent) / 100) * Math.PI * 2 * 54}`}
            strokeWidth="12"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-wrap gap-2">
        {!isRunning ? (
          <button onClick={start} className="rounded-xl bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700">
            Start
          </button>
        ) : (
          <button onClick={pause} className="rounded-xl bg-gray-900 px-4 py-2 text-white shadow hover:bg-black">
            Pause
          </button>
        )}
        <button onClick={reset} className="rounded-xl border px-4 py-2 hover:bg-gray-50">Reset</button>
        <button onClick={skip} className="rounded-xl border px-4 py-2 hover:bg-gray-50">Skip</button>
      </div>

      <details className="rounded-xl border p-4 open:shadow-sm">
        <summary className="cursor-pointer select-none font-medium">Settings</summary>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <label className="flex items-center justify-between gap-3 text-sm">
            Focus (min)
            <input
              type="number"
              min={1}
              className="w-24 rounded-md border px-2 py-1"
              value={focusMinutes}
              onChange={(e) => setFocusMinutes(Number(e.target.value))}
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm">
            Break (min)
            <input
              type="number"
              min={1}
              className="w-24 rounded-md border px-2 py-1"
              value={breakMinutes}
              onChange={(e) => setBreakMinutes(Number(e.target.value))}
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm">
            Auto-start next phase
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={!!autoStart}
              onChange={(e) => setAutoStart(e.target.checked)}
            />
          </label>
        </div>
      </details>
    </div>
  );
}

function requestNotificationPermission() {
  if (typeof window === "undefined" || !("Notification" in window)) return;
  if (Notification.permission === "default") Notification.requestPermission();
}
function notify(title: string, options?: NotificationOptions) {
  if (typeof window === "undefined" || !("Notification" in window)) return;
  if (Notification.permission === "granted") new Notification(title, options);
}
function pulse() {
  if (typeof window === "undefined") return;
  document.body.animate(
    [{ filter: "saturate(1)" }, { filter: "saturate(1.4)" }, { filter: "saturate(1)" }],
    { duration: 500, easing: "ease-in-out" }
  );
}
