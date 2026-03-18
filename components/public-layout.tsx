import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/movies", label: "Movies" },
  { href: "/series", label: "Series" },
  { href: "/admin", label: "Admin" }
];

export function PublicLayout({
  children,
  compact = false
}: {
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050b16]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="headline-font rounded-full border border-gold/50 bg-gold/10 px-3 py-2 text-2xl leading-none text-gold">
              CM
            </span>
            <div>
              <div className="headline-font text-3xl leading-none text-white">CineMax</div>
              <div className="text-xs uppercase tracking-[0.28em] text-slate-300">
                No Ads. Just Movies.
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-gold">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className={compact ? "" : "pb-16"}>{children}</main>

      <footer className="border-t border-white/10 bg-[#060d19]/80">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <div>
            <div className="headline-font text-3xl text-white">CineMax</div>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
              Movie streaming portal inspired by HomieTV&apos;s catalog structure, rebuilt as an
              ad-free experience with an admin dashboard and metadata-assisted publishing flow.
            </p>
          </div>
          <div className="grid gap-2 text-sm text-slate-300">
            <Link href="/">Home</Link>
            <Link href="/movies">Movies</Link>
            <Link href="/series">Series</Link>
            <Link href="/admin">Admin Dashboard</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
