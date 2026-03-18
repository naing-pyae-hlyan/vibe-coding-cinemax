import { redirect } from "next/navigation";

import { isAdminAuthenticated } from "@/lib/auth";

export default async function AdminLoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdminAuthenticated()) {
    redirect("/admin");
  }

  const params = await searchParams;

  return (
    <div className="grid min-h-screen place-items-center bg-[#050b16] px-4 py-12">
      <div className="surface-card w-full max-w-lg rounded-[2rem] p-8 shadow-halo">
        <p className="text-xs uppercase tracking-[0.3em] text-teal">Admin Access</p>
        <h1 className="headline-font mt-3 text-5xl text-white">Sign In</h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Manage the public catalog, paste stream URLs from your server, and auto-fill metadata
          after typing a movie name.
        </p>

        <form action="/api/admin/login" method="post" className="mt-8 grid gap-5">
          <label>
            <span className="label-text">Username</span>
            <input name="username" className="input-base" placeholder="admin" />
          </label>
          <label>
            <span className="label-text">Password</span>
            <input name="password" type="password" className="input-base" placeholder="••••••••" />
          </label>
          <button
            type="submit"
            className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink transition hover:bg-[#ffd39b]"
          >
            Enter Dashboard
          </button>
        </form>

        {params.error ? (
          <p className="mt-5 rounded-2xl border border-crimson/30 bg-crimson/10 px-4 py-3 text-sm text-red-200">
            Invalid username or password.
          </p>
        ) : null}

        <p className="mt-6 text-xs leading-6 text-slate-400">
          Change `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_SECRET` in `.env.local` before
          deploying.
        </p>
      </div>
    </div>
  );
}
