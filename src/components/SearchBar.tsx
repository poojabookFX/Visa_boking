"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";

export default function SearchBar({ initialQuery = "" }: { initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery);
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    router.push(`/destinations${params.toString() ? `?${params.toString()}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl items-center gap-2 rounded-full border border-ink/15 bg-white p-2 pl-5 shadow-[0_8px_24px_-10px_rgba(18,42,75,0.35)]"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="flex-shrink-0 text-ink-700/50">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Where are you flying to?"
        className="flex-1 bg-transparent py-2 text-sm text-ink outline-none placeholder:text-ink-700/40"
      />
      <button
        type="submit"
        className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper hover:bg-coral transition-colors"
      >
        Search visas
      </button>
    </form>
  );
}
