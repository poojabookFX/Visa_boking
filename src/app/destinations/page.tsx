import { Suspense } from "react";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import CountryCard from "@/components/CountryCard";
import { searchCountries } from "@/lib/countries";

export const metadata = {
  title: "Destinations — Trip2Explore",
};

export default function DestinationsPage({
  searchParams,
}: {
  searchParams: { q?: string; continent?: string; visaType?: string };
}) {
  const results = searchCountries({
    q: searchParams.q,
    continent: searchParams.continent,
    visaType: searchParams.visaType,
  });

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <span className="eyebrow text-coral">All destinations</span>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink md:text-4xl">
        Find your visa
      </h1>
      <p className="mt-2 max-w-xl text-sm text-ink-700/70">
        Compare visa type, processing time and price across every destination
        we cover.
      </p>

      <div className="mt-6">
        <SearchBar initialQuery={searchParams.q} />
      </div>

      <div className="mt-8">
        <Suspense fallback={null}>
          <FilterBar />
        </Suspense>
      </div>

      <p className="mt-8 font-mono text-xs uppercase tracking-wide text-ink-700/50">
        {results.length} destination{results.length !== 1 ? "s" : ""} found
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-white/50 px-6 py-16 text-center">
          <p className="font-display text-xl text-ink">No destinations match yet</p>
          <p className="mt-2 text-sm text-ink-700/60">
            Try a different search term or clear your filters.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => (
            <CountryCard key={c.id} country={c} />
          ))}
        </div>
      )}
    </div>
  );
}
