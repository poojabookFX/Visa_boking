import Link from "next/link";
import { Country } from "@/lib/countries";

export default function CountryCard({ country }: { country: Country }) {
  return (
    <Link
      href={`/destinations/${country.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white/70 transition-all hover:-translate-y-1 hover:shadow-[0_12px_30px_-12px_rgba(18,42,75,0.25)]"
    >
      <div className="relative flex h-36 items-center justify-center bg-ink-950 overflow-hidden">
        <span className="text-6xl transition-transform group-hover:scale-110">
          {country.flag}
        </span>
        {country.popular && (
          <span className="absolute right-3 top-3 rounded-full bg-coral px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-paper">
            Popular
          </span>
        )}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-ink-950 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-ink">
          {country.name}
        </h3>
        <p className="mt-1 text-sm text-ink-700/70 line-clamp-1">
          {country.heroTagline}
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs text-ink-700/70">
          <span className="rounded-full border border-line px-2 py-1 font-mono">
            {country.visaType}
          </span>
          <span className="rounded-full border border-line px-2 py-1 font-mono">
            {country.processingTime}
          </span>
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-dashed border-line pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-ink-700/50">
              Starts at
            </p>
            <p className="font-mono text-lg font-semibold text-ink">
              ₹{country.price.toLocaleString("en-IN")}
            </p>
          </div>
          <span className="flex items-center gap-1 text-sm font-semibold text-coral">
            Apply
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
