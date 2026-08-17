"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

interface SessionUser {
  id: string;
  name: string;
  email: string;
}

export default function Navbar() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setUser(d.user))
      .catch(() => setUser(null));
  }, [pathname]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink text-ink font-display text-sm rotate-[-6deg]">
            T2
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            Trip<span className="text-coral">2</span>Explore
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/destinations"
            className="text-sm font-medium text-ink-800 hover:text-coral transition-colors"
          >
            Destinations
          </Link>
          <Link
            href="/how-it-works"
            className="text-sm font-medium text-ink-800 hover:text-coral transition-colors"
          >
            How it works
          </Link>
          <Link
            href="/my-bookings"
            className="text-sm font-medium text-ink-800 hover:text-coral transition-colors"
          >
            Track application
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm text-ink-700">Hi, {user.name.split(" ")[0]}</span>
              <button
                onClick={handleLogout}
                className="rounded-full border border-ink/20 px-4 py-2 text-sm font-medium text-ink hover:bg-ink hover:text-paper transition-colors"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-ink-800 hover:text-coral transition-colors"
              >
                Log in
              </Link>
              <Link
                href="/destinations"
                className="rounded-full bg-coral px-4 py-2 text-sm font-semibold text-paper hover:bg-coral-600 transition-colors"
              >
                Apply for a visa
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden text-ink"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-paper px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <Link href="/destinations" onClick={() => setMenuOpen(false)}>
              Destinations
            </Link>
            <Link href="/how-it-works" onClick={() => setMenuOpen(false)}>
              How it works
            </Link>
            <Link href="/my-bookings" onClick={() => setMenuOpen(false)}>
              Track application
            </Link>
            {user ? (
              <button onClick={handleLogout} className="text-left text-coral">
                Log out ({user.name.split(" ")[0]})
              </button>
            ) : (
              <Link href="/login" onClick={() => setMenuOpen(false)}>
                Log in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
