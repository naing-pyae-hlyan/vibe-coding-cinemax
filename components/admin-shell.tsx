import Link from "next/link";

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/titles/new", label: "Add Title" },
  { href: "/", label: "Open Site" }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#050b16]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
        <header className="surface-card flex flex-col gap-5 rounded-[2rem] px-6 py-5 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="headline-font text-4xl text-white">CineMax Admin</div>
            <p className="mt-2 text-sm text-slate-300">
              Publish titles, manage stream links, and auto-fill metadata after typing a movie name.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-gold/40 hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
            <form action="/api/admin/logout" method="post">
              <button
                type="submit"
                className="rounded-full border border-crimson/30 bg-crimson/10 px-4 py-2 text-sm font-medium text-red-200 transition hover:border-crimson/60"
              >
                Logout
              </button>
            </form>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
