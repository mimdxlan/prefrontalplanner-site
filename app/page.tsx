// app/page.tsx
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-gray-200">
        <h1 className="mb-3 text-3xl font-bold">Prefrontal Planner</h1>
        <p className="mb-6 text-gray-600">
          A dopamine-friendly workflow: focus blocks, Now/Next/Later buckets, and tiny rewards.
        </p>
        <a
          href="/planner"
          className="inline-flex rounded-xl bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700"
        >
          Open Planner
        </a>
      </div>
    </main>
  );
}
