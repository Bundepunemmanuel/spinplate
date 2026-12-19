import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gold/20 bg-wine">
      <div className="mx-auto max-w-3xl px-4 py-8 text-sm text-cream/60 sm:px-6">
        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wide text-cream/70">
          <Link href="/us" className="hover:text-gold">
            United States
          </Link>
          <Link href="/uk" className="hover:text-gold">
            United Kingdom
          </Link>
          <Link href="/ca" className="hover:text-gold">
            Canada
          </Link>
          <Link href="/au" className="hover:text-gold">
            Australia
          </Link>
          <Link href="/ie" className="hover:text-gold">
            Ireland
          </Link>
          <Link href="/nz" className="hover:text-gold">
            New Zealand
          </Link>
        </div>
        <p className="max-w-md">
          Venue data comes from OpenStreetMap contributors. Hours, ratings,
          and availability may vary — always worth a quick call ahead.
        </p>
        <p className="mt-4 font-mono text-xs">© {new Date().getFullYear()} SpinPlate</p>
      </div>
    </footer>
  );
}
