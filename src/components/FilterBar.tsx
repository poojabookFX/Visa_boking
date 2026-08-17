"use client";

import { useRouter, useSearchParams } from "next/navigation";

const CONTINENTS = ["All", "Asia", "Europe", "Middle East", "North America", "Africa", "Oceania", "South America"];
const VISA_TYPES = ["All", "e-Visa", "Visa on Arrival", "Sticker Visa"];

export default function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const continent = searchParams.get("continent") || "All";
  const visaType = searchParams.get("visaType") || "All";
  const q = searchParams.get("q") || "";

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "All") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/destinations?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-4">
      {q && (
        <div className="flex items-center gap-2 text-sm text-ink-700/70">
          Showing results for <span className="font-semibold text-ink">&quot;{q}&quot;</span>
          <button
            onClick={() => {
              const params = new URLSearchParams(searchParams.toString());
              params.delete("q");
              router.push(`/destinations?${params.toString()}`);
            }}
            className="text-coral hover:underline"
          >
            clear
          </button>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-mono text-xs uppercase tracking-wide text-ink-700/50">
          Region
        </span>
        {CONTINENTS.map((c) => (
          <button
            key={c}
            onClick={() => updateParam("continent", c)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              continent === c
                ? "border-ink bg-ink text-paper"
                : "border-line text-ink-700 hover:border-ink/40"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-mono text-xs uppercase tracking-wide text-ink-700/50">
          Visa type
        </span>
        {VISA_TYPES.map((v) => (
          <button
            key={v}
            onClick={() => updateParam("visaType", v)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              visaType === v
                ? "border-coral bg-coral text-paper"
                : "border-line text-ink-700 hover:border-coral/40"
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
