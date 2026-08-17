import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllCountries, getCountryBySlug } from "@/lib/countries";
import PassportStamp from "@/components/PassportStamp";

export function generateStaticParams() {
  return getAllCountries().map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const country = getCountryBySlug(params.slug);
  if (!country) return { title: "Destination not found — Trip2Explore" };
  return { title: `${country.name} visa — Trip2Explore` };
}

export default function CountryDetailPage({ params }: { params: { slug: string } }) {
  const country = getCountryBySlug(params.slug);
  if (!country) notFound();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <Link href="/destinations" className="text-sm text-ink-700/60 hover:text-coral">
        ← All destinations
      </Link>

      <div className="mt-6 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <span className="text-5xl">{country.flag}</span>
            <div>
              <h1 className="font-display text-3xl font-semibold text-ink md:text-4xl">
                {country.name} visa
              </h1>
              <p className="mt-1 text-sm text-ink-700/60">
                ★ {country.rating} · {country.reviews.toLocaleString("en-IN")} applications
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-xl text-base text-ink-800/80">
            {country.description}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { label: "Visa type", value: country.visaType },
              { label: "Processing time", value: country.processingTime },
              { label: "Stay duration", value: country.stayDuration },
              { label: "Entry type", value: country.entryType },
              { label: "Validity", value: country.validity },
              { label: "Continent", value: country.continent },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-line bg-white/60 p-4">
                <p className="eyebrow">{item.label}</p>
                <p className="mt-1 font-display text-base font-semibold text-ink">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h2 className="font-display text-xl font-semibold text-ink">
              What you&apos;ll need
            </h2>
            <ul className="mt-4 space-y-3">
              {country.requirements.map((req) => (
                <li key={req} className="flex items-start gap-3 text-sm text-ink-800/80">
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-teal text-teal">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Price / apply card */}
        <div className="h-fit rounded-2xl border border-line bg-white shadow-[0_12px_30px_-12px_rgba(18,42,75,0.2)]">
          <div className="perforated-right flex items-center justify-between px-6 py-5">
            <div>
              <p className="eyebrow">Total price / traveler</p>
              <p className="font-display text-2xl font-semibold text-ink">
                ₹{country.price.toLocaleString("en-IN")}
              </p>
            </div>
            <PassportStamp label={country.visaType} color="coral" size="sm" rotate={8} />
          </div>

          <div className="space-y-2 px-6 py-5 text-sm">
            <div className="flex justify-between text-ink-700/70">
              <span>Government fee</span>
              <span className="font-mono">₹{country.govFee.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-ink-700/70">
              <span>Service fee</span>
              <span className="font-mono">₹{country.serviceFee.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between border-t border-dashed border-line pt-2 font-semibold text-ink">
              <span>Total</span>
              <span className="font-mono">₹{country.price.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div className="px-6 pb-6">
            <Link
              href={`/apply/${country.slug}`}
              className="block w-full rounded-full bg-coral py-3 text-center text-sm font-semibold text-paper hover:bg-coral-600 transition-colors"
            >
              Apply now
            </Link>
            <p className="mt-3 text-center text-xs text-ink-700/50">
              No payment required to start — review before you pay.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
