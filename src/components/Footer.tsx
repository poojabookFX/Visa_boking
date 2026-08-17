import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-paper/80">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <span className="font-display text-xl font-semibold text-paper">
              Trip<span className="text-coral">2</span>Explore
            </span>
            <p className="mt-3 max-w-xs text-sm text-paper/60">
              Visa applications, tracked door to stamp. Built for travellers
              who&apos;d rather be packing than filling forms.
            </p>
          </div>

          <div>
            <p className="eyebrow mb-3 text-paper/50">Destinations</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/destinations?continent=Asia" className="hover:text-coral">Asia</Link></li>
              <li><Link href="/destinations?continent=Europe" className="hover:text-coral">Europe</Link></li>
              <li><Link href="/destinations?continent=Middle East" className="hover:text-coral">Middle East</Link></li>
              <li><Link href="/destinations" className="hover:text-coral">All destinations</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-3 text-paper/50">Company</p>
            <ul className="space-y-2 text-sm">
              <li><Link href="/how-it-works" className="hover:text-coral">How it works</Link></li>
              <li><Link href="/my-bookings" className="hover:text-coral">Track application</Link></li>
              <li><Link href="/login" className="hover:text-coral">Log in</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-3 text-paper/50">Support</p>
            <ul className="space-y-2 text-sm text-paper/70">
              <li>support@trip2explore.example</li>
              <li>Mon–Sat, 9am–9pm IST</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-6 text-xs text-paper/40 md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Trip2Explore. Demo project — not a licensed visa agency.</span>
          <span className="font-mono">BUILT IN NEXT.JS</span>
        </div>
      </div>
    </footer>
  );
}
