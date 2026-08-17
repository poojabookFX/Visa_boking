"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Country } from "@/lib/countries";
import PassportStamp from "@/components/PassportStamp";

interface TravelerForm {
  fullName: string;
  passportNumber: string;
  dateOfBirth: string;
  nationality: string;
}

const emptyTraveler: TravelerForm = {
  fullName: "",
  passportNumber: "",
  dateOfBirth: "",
  nationality: "Indian",
};

const STEPS = ["Trip details", "Travelers", "Review & submit"];

export default function ApplyForm({ country }: { country: Country }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState<TravelerForm[]>([{ ...emptyTraveler }]);

  const total = country.price * travelers.length;

  function updateTraveler(index: number, field: keyof TravelerForm, value: string) {
    setTravelers((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  }

  function addTraveler() {
    setTravelers((prev) => [...prev, { ...emptyTraveler }]);
  }

  function removeTraveler(index: number) {
    setTravelers((prev) => prev.filter((_, i) => i !== index));
  }

  function canProceedStep0() {
    return email.trim().length > 3 && phone.trim().length >= 7 && travelDate.trim().length > 0;
  }

  function canProceedStep1() {
    return travelers.every(
      (t) => t.fullName.trim() && t.passportNumber.trim() && t.dateOfBirth.trim() && t.nationality.trim()
    );
  }

  async function handleSubmit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          countrySlug: country.slug,
          applicantEmail: email,
          applicantPhone: phone,
          travelDate,
          travelers,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }
      router.push(`/booking-confirmation/${data.booking.id}`);
    } catch {
      setError("Network error — please check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="text-4xl">{country.flag}</span>
        <div>
          <p className="eyebrow">Applying for</p>
          <h1 className="font-display text-2xl font-semibold text-ink">
            {country.name} — {country.visaType}
          </h1>
        </div>
      </div>

      {/* Step indicator */}
      <div className="mt-8 flex items-center gap-3">
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-3">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                  i <= step ? "bg-ink text-paper" : "bg-white border border-line text-ink-700/50"
                }`}
              >
                {i + 1}
              </span>
              <span className={`hidden text-sm font-medium sm:block ${i <= step ? "text-ink" : "text-ink-700/40"}`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-px flex-1 ${i < step ? "bg-ink" : "bg-line"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-line bg-white p-6 md:p-8">
        {step === 0 && (
          <div className="space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-ink"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">Phone number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-ink"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">Planned travel date</label>
              <input
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-ink"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">Number of travelers</label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => travelers.length > 1 && removeTraveler(travelers.length - 1)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:border-ink"
                >
                  −
                </button>
                <span className="w-8 text-center font-mono text-sm">{travelers.length}</span>
                <button
                  type="button"
                  onClick={addTraveler}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:border-ink"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-8">
            {travelers.map((t, i) => (
              <div key={i} className={i > 0 ? "border-t border-dashed border-line pt-6" : ""}>
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-display text-base font-semibold text-ink">
                    Traveler {i + 1}
                  </p>
                  {travelers.length > 1 && (
                    <button
                      onClick={() => removeTraveler(i)}
                      className="text-xs font-medium text-coral hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink">Full name (as on passport)</label>
                    <input
                      value={t.fullName}
                      onChange={(e) => updateTraveler(i, "fullName", e.target.value)}
                      className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-ink"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink">Passport number</label>
                    <input
                      value={t.passportNumber}
                      onChange={(e) => updateTraveler(i, "passportNumber", e.target.value)}
                      className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-ink"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink">Date of birth</label>
                    <input
                      type="date"
                      value={t.dateOfBirth}
                      onChange={(e) => updateTraveler(i, "dateOfBirth", e.target.value)}
                      className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-ink"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink">Nationality</label>
                    <input
                      value={t.nationality}
                      onChange={(e) => updateTraveler(i, "nationality", e.target.value)}
                      className="w-full rounded-lg border border-line bg-paper px-4 py-2.5 text-sm outline-none focus:border-ink"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-semibold text-ink">Review your application</p>
              <PassportStamp label="Pending" sub="Review" color="gold" size="sm" rotate={-6} />
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between border-b border-dashed border-line pb-2">
                <span className="text-ink-700/60">Email</span>
                <span className="font-medium text-ink">{email}</span>
              </div>
              <div className="flex justify-between border-b border-dashed border-line pb-2">
                <span className="text-ink-700/60">Phone</span>
                <span className="font-medium text-ink">{phone}</span>
              </div>
              <div className="flex justify-between border-b border-dashed border-line pb-2">
                <span className="text-ink-700/60">Travel date</span>
                <span className="font-medium text-ink">{travelDate}</span>
              </div>
              {travelers.map((t, i) => (
                <div key={i} className="flex justify-between border-b border-dashed border-line pb-2">
                  <span className="text-ink-700/60">Traveler {i + 1}</span>
                  <span className="font-medium text-ink">
                    {t.fullName} · {t.passportNumber}
                  </span>
                </div>
              ))}
              <div className="flex justify-between pt-2 text-base font-semibold text-ink">
                <span>Total ({travelers.length} × ₹{country.price.toLocaleString("en-IN")})</span>
                <span className="font-mono">₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-lg bg-coral-50 px-4 py-3 text-sm text-coral-600">
                {error}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink disabled:opacity-30"
        >
          Back
        </button>

        {step < 2 ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            disabled={step === 0 ? !canProceedStep0() : !canProceedStep1()}
            className="rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-paper hover:bg-coral disabled:opacity-30 transition-colors"
          >
            Continue
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="rounded-full bg-coral px-6 py-2.5 text-sm font-semibold text-paper hover:bg-coral-600 disabled:opacity-50 transition-colors"
          >
            {submitting ? "Submitting…" : "Submit application"}
          </button>
        )}
      </div>
    </div>
  );
}
