import Link from "next/link";
import { notFound } from "next/navigation";
import { database } from "@/lib/db";
import PassportStamp from "@/components/PassportStamp";

export default function ConfirmationPage({ params }: { params: { id: string } }) {
  const booking = database.getBookingById(params.id);
  if (!booking) notFound();

  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <div className="text-center">
        <PassportStamp label="Received" sub={booking.reference} color="teal" size="lg" rotate={-6} />
        <h1 className="mt-6 font-display text-3xl font-semibold text-ink">
          Application submitted
        </h1>
        <p className="mt-2 text-sm text-ink-700/70">
          We&apos;ve sent a copy to <span className="font-medium text-ink">{booking.applicantEmail}</span>.
          You can track its status any time.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-line bg-white shadow-[0_12px_30px_-12px_rgba(18,42,75,0.2)]">
        <div className="perforated-right flex items-center justify-between px-6 py-5">
          <div>
            <p className="eyebrow">Reference</p>
            <p className="font-mono text-lg font-semibold text-ink">{booking.reference}</p>
          </div>
          <span className="text-3xl">{booking.flag}</span>
        </div>

        <div className="grid grid-cols-2 gap-y-4 px-6 py-5 text-sm">
          <div>
            <p className="eyebrow">Destination</p>
            <p className="font-medium text-ink">{booking.countryName}</p>
          </div>
          <div>
            <p className="eyebrow">Travel date</p>
            <p className="font-medium text-ink">{booking.travelDate}</p>
          </div>
          <div>
            <p className="eyebrow">Travelers</p>
            <p className="font-medium text-ink">{booking.travelers.length}</p>
          </div>
          <div>
            <p className="eyebrow">Status</p>
            <p className="font-medium text-coral">Pending documents</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-dashed border-line px-6 py-4">
          <span className="text-sm text-ink-700/60">Total paid on approval</span>
          <span className="font-mono text-base font-semibold text-ink">
            ₹{booking.totalPrice.toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Link
          href={`/my-bookings?email=${encodeURIComponent(booking.applicantEmail)}`}
          className="rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-paper hover:bg-coral transition-colors"
        >
          Track this application
        </Link>
        <Link
          href="/destinations"
          className="rounded-full border border-line px-6 py-2.5 text-sm font-medium text-ink hover:border-ink"
        >
          Apply for another destination
        </Link>
      </div>
    </div>
  );
}
