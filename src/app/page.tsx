import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import CountryCard from "@/components/CountryCard";
import PassportStamp from "@/components/PassportStamp";
import { getAllCountries } from "@/lib/countries";

export default function Home() {
  const popular = getAllCountries().filter((c) => c.popular).slice(0, 8);

  return (
    <div>
      {/* Hero — styled as a boarding pass */}
      <section className="relative overflow-hidden bg-ink">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.25]"
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
        >
          <path d="M120 560 C 300 480, 380 420, 520 380 S 780 280, 980 140" className="dotted-route" stroke="#F5F5F0" strokeWidth="1.5" fill="none" />
          <circle cx="120" cy="560" r="4" fill="#E1592C" />
          <circle cx="520" cy="380" r="3" fill="#F5F5F0" />
          <circle cx="980" cy="140" r="4" fill="#E1592C" />
        </svg>

        <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-16 md:pt-24">
          <div className="grid items-center gap-14 md:grid-cols-2">
            <div>
              <span className="eyebrow text-coral">Visa applications, simplified</span>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-paper md:text-5xl">
                Get your visa <em className="text-coral not-italic">stamped</em>,
                not stuck in a queue.
              </h1>
              <p className="mt-5 max-w-md text-base text-paper/70">
                e-Visas, visa on arrival and embassy filings for 190+
                countries — apply online, track every step, land with your
                approval already in hand.
              </p>

              <div className="mt-8">
                <SearchBar />
              </div>

              <div className="mt-8 flex items-center gap-6 text-paper/60">
                <div>
                  <p className="font-display text-2xl font-semibold text-paper">190+</p>
                  <p className="text-xs">destinations</p>
                </div>
                <div className="h-8 w-px bg-paper/15" />
                <div>
                  <p className="font-display text-2xl font-semibold text-paper">98.4%</p>
                  <p className="text-xs">approval rate</p>
                </div>
                <div className="h-8 w-px bg-paper/15" />
                <div>
                  <p className="font-display text-2xl font-semibold text-paper">4.8/5</p>
                  <p className="text-xs">from 120k+ travellers</p>
                </div>
              </div>
            </div>

            {/* Boarding pass card */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="relative rounded-2xl bg-paper shadow-2xl">
                <div className="perforated-right flex items-center justify-between rounded-t-2xl bg-paper px-6 py-5">
                  <div>
                    <p className="eyebrow">Applicant</p>
                    <p className="font-display text-lg font-semibold text-ink">A. Sharma</p>
                  </div>
                  <PassportStamp label="Approved" sub="Visa" color="teal" rotate={-10} size="sm" />
                </div>

                <div className="grid grid-cols-2 gap-y-4 px-6 py-5">
                  <div>
                    <p className="eyebrow">From</p>
                    <p className="font-mono text-sm font-semibold text-ink">DEL</p>
                  </div>
                  <div>
                    <p className="eyebrow">To</p>
                    <p className="font-mono text-sm font-semibold text-ink">DXB</p>
                  </div>
                  <div>
                    <p className="eyebrow">Visa type</p>
                    <p className="font-mono text-sm font-semibold text-ink">e-Visa</p>
                  </div>
                  <div>
                    <p className="eyebrow">Validity</p>
                    <p className="font-mono text-sm font-semibold text-ink">60 days</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-dashed border-line px-6 py-4">
                  <span className="font-mono text-xs text-ink-700/60">T2E-8F31KD</span>
                  <div className="flex gap-1">
                    {Array.from({ length: 22 }).map((_, i) => (
                      <span key={i} className="h-6 w-[2px] bg-ink" style={{ opacity: i % 3 === 0 ? 1 : 0.4 }} />
                    ))}
                  </div>
                </div>
              </div>
              {/* punch-hole shadow circles to sell the ticket-stub look */}
              <div className="absolute -left-3 top-[92px] h-6 w-6 rounded-full bg-ink" />
              <div className="absolute -right-3 top-[92px] h-6 w-6 rounded-full bg-ink" />
            </div>
          </div>
        </div>
      </section>

      {/* Popular destinations */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between">
          <div>
            <span className="eyebrow text-coral">Where to next</span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
              Popular right now
            </h2>
          </div>
          <Link href="/destinations" className="hidden text-sm font-semibold text-coral hover:underline md:block">
            View all destinations →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((c) => (
            <CountryCard key={c.id} country={c} />
          ))}
        </div>

        <Link href="/destinations" className="mt-8 block text-center text-sm font-semibold text-coral hover:underline md:hidden">
          View all destinations →
        </Link>
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-ink-950/[0.02]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <span className="eyebrow text-coral">The process</span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
            Three steps to your stamp
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Pick a destination",
                copy: "Search any country and see the exact visa type, price and processing time upfront — no hidden fees.",
              },
              {
                title: "Fill in your details once",
                copy: "One guided form for traveler details and documents. We flag anything missing before you submit.",
              },
              {
                title: "Track it to approval",
                copy: "Watch your application move from review to approved, and get your e-visa or documents by email.",
              },
            ].map((step, i) => (
              <div key={step.title} className="relative rounded-2xl border border-line bg-white/60 p-6">
                <span className="font-mono text-xs text-coral">STEP {i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-ink-700/70">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / stamps row */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-col items-center gap-10 rounded-3xl bg-ink px-8 py-14 text-center md:flex-row md:justify-between md:text-left">
          <div className="max-w-md">
            <h2 className="font-display text-2xl font-semibold text-paper md:text-3xl">
              120,000+ travellers have gotten their stamp through Trip2Explore.
            </h2>
            <p className="mt-3 text-sm text-paper/60">
              Real-time tracking, document checks before submission, and a
              human support team if your application needs a nudge.
            </p>
            <Link
              href="/destinations"
              className="mt-6 inline-block rounded-full bg-coral px-6 py-3 text-sm font-semibold text-paper hover:bg-coral-600 transition-colors"
            >
              Start your application
            </Link>
          </div>
          <div className="flex gap-4">
            <PassportStamp label="Verified" sub="Docs" color="gold" rotate={-12} />
            <PassportStamp label="Approved" sub="98.4%" color="teal" rotate={6} />
            <PassportStamp label="Tracked" sub="Live" color="coral" rotate={-4} />
          </div>
        </div>
      </section>
    </div>
  );
}
