"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PassportStamp from "@/components/PassportStamp";

interface Traveler {
  fullName: string;
  passportNumber: string;
}

interface Booking {
  id: string;
  reference: string;
  countryName: string;
  flag: string;
  travelDate: string;
  travelers: Traveler[];
  totalPrice: number;
  status: string;
  createdAt: string;
}

const STATUS_LABEL: Record<string, { label: string; color: "coral" | "teal" | "gold" | "ink" }> = {
  pending_documents: { label: "Pending docs", color: "gold" },
  in_review: { label: "In review", color: "coral" },
  approved: { label: "Approved", color: "teal" },
  rejected: { label: "Rejected", color: "ink" },
};

function BookingsContent() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [bookings, setBookings] = useState<Booking[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function lookup(e?: React.FormEvent) {
    e?.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/bookings?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      setBookings(data.bookings || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (searchParams.get("email")) {
      lookup();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-5 py-14">
      <span className="eyebrow text-coral">Track your application</span>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
        Find your booking
      </h1>
      <p className="mt-2 text-sm text-ink-700/70">
        Enter the email you used when applying to see the status of every application.
      </p>

      <form onSubmit={lookup} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1 rounded-full border border-line bg-white px-5 py-3 text-sm outline-none focus:border-ink"
        />
        <button
          type="submit"
          className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper hover:bg-coral transition-colors"
        >
          {loading ? "Searching…" : "Find my applications"}
        </button>
      </form>

      {searched && !loading && bookings && bookings.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-line bg-white/50 px-6 py-16 text-center">
          <p className="font-display text-xl text-ink">No applications found</p>
          <p className="mt-2 text-sm text-ink-700/60">
            Double check the email address, or start a new application.
          </p>
        </div>
      )}

      {bookings && bookings.length > 0 && (
        <div className="mt-10 space-y-5">
          {bookings.map((b) => {
            const status = STATUS_LABEL[b.status] || STATUS_LABEL.pending_documents;
            return (
              <div
                key={b.id}
                className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{b.flag}</span>
                  <div>
                    <p className="font-display text-lg font-semibold text-ink">{b.countryName}</p>
                    <p className="font-mono text-xs text-ink-700/50">{b.reference}</p>
                    <p className="mt-1 text-xs text-ink-700/60">
                      {b.travelers.length} traveler{b.travelers.length > 1 ? "s" : ""} · Travelling {b.travelDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-semibold text-ink">
                    ₹{b.totalPrice.toLocaleString("en-IN")}
                  </span>
                  <PassportStamp label={status.label} color={status.color} size="sm" rotate={-6} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function MyBookingsPage() {
  return (
    <Suspense fallback={null}>
      <BookingsContent />
    </Suspense>
  );
}
