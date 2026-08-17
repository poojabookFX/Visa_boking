import Link from "next/link";
import PassportStamp from "@/components/PassportStamp";

const steps = [
  {
    title: "Search your destination",
    copy: "Tell us where you're headed. We show every valid visa route — e-Visa, visa on arrival or embassy filing — with the real price and processing time upfront.",
    stamp: { label: "Search", color: "ink" as const },
  },
  {
    title: "Fill in traveler details",
    copy: "One guided form covers passport details for every traveler in your group. We flag missing fields before you can submit, so nothing bounces back later.",
    stamp: { label: "Details", color: "gold" as const },
  },
  {
    title: "We review before it's filed",
    copy: "Your application is checked against the destination's requirements before it goes to the government or consulate queue.",
    stamp: { label: "Review", color: "coral" as const },
  },
  {
    title: "Track it to approval",
    copy: "Follow your application's status — pending documents, in review, approved — from the tracking page, using just your email.",
    stamp: { label: "Approved", color: "teal" as const },
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16">
      <span className="eyebrow text-coral">How it works</span>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink md:text-4xl">
        From search to stamp, in four steps
      </h1>
      <p className="mt-3 max-w-xl text-sm text-ink-700/70">
        No embassy queues to figure out on your own — we handle the sequence,
        you just fill in the details once.
      </p>

      <div className="mt-12 space-y-6">
        {steps.map((step, i) => (
          <div
            key={step.title}
            className="flex flex-col items-start gap-5 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center"
          >
            <PassportStamp label={step.stamp.label} sub={`0${i + 1}`} color={step.stamp.color} rotate={i % 2 === 0 ? -8 : 8} />
            <div>
              <h2 className="font-display text-lg font-semibold text-ink">{step.title}</h2>
              <p className="mt-1 text-sm text-ink-700/70">{step.copy}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 rounded-2xl bg-ink px-8 py-10 text-center">
        <h2 className="font-display text-2xl font-semibold text-paper">
          Ready when you are.
        </h2>
        <Link
          href="/destinations"
          className="mt-5 inline-block rounded-full bg-coral px-6 py-3 text-sm font-semibold text-paper hover:bg-coral-600 transition-colors"
        >
          Browse destinations
        </Link>
      </div>
    </div>
  );
}
