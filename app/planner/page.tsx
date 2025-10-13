// app/planner/page.tsx
"use client";

import FocusTimer from "@/components/FocusTimer";
import TaskBuckets from "@/components/TaskBuckets";
import DopamineMenu from "@/components/DopamineMenu";

export default function PlannerPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-6xl p-6">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Prefrontal Planner</h1>
          <a href="/" className="rounded-xl border px-3 py-1.5 text-sm hover:bg-gray-100">
            Home
          </a>
        </header>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 lg:col-span-2">
            <h2 className="mb-4 text-lg font-semibold">Now / Next / Later</h2>
            <TaskBuckets />
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
              <h2 className="mb-4 text-lg font-semibold">Focus Block</h2>
              <FocusTimer />
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200">
              <h2 className="mb-4 text-lg font-semibold">Dopamine Menu</h2>
              <DopamineMenu />
            </div>
          </div>
        </section>

        <footer className="mt-10 text-center text-sm text-gray-500">
          Local-first: your data stays in your browser via localStorage.
        </footer>
      </div>
    </main>
  );
}

