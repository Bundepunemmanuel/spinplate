import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="border-b border-gold/20 bg-wine">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo-192.png" alt="" width={32} height={32} className="rounded-full" priority />
          <span className="font-display text-xl font-semibold text-cream">
            SpinPlate
          </span>
        </Link>
        <nav aria-label="Countries" className="flex flex-wrap items-center justify-end gap-1 text-[11px] font-semibold uppercase tracking-wide text-cream/70 sm:gap-2 sm:text-xs">
          <Link href="/us" className="rounded-full px-2 py-1 transition-colors hover:bg-wine2 hover:text-gold sm:px-2.5">
            US
          </Link>
          <Link href="/uk" className="rounded-full px-2 py-1 transition-colors hover:bg-wine2 hover:text-gold sm:px-2.5">
            UK
          </Link>
          <Link href="/ca" className="rounded-full px-2 py-1 transition-colors hover:bg-wine2 hover:text-gold sm:px-2.5">
            CA
          </Link>
          <Link href="/au" className="rounded-full px-2 py-1 transition-colors hover:bg-wine2 hover:text-gold sm:px-2.5">
            AU
          </Link>
          <Link href="/ie" className="rounded-full px-2 py-1 transition-colors hover:bg-wine2 hover:text-gold sm:px-2.5">
            IE
          </Link>
          <Link href="/nz" className="rounded-full px-2 py-1 transition-colors hover:bg-wine2 hover:text-gold sm:px-2.5">
            NZ
          </Link>
        </nav>
      </div>
    </header>
  );
}
