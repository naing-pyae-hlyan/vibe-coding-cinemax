import Link from "next/link";

import { PublicLayout } from "@/components/public-layout";

export default function NotFoundPage() {
  return (
    <PublicLayout compact>
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-teal">404</p>
        <h1 className="headline-font mt-4 text-6xl text-white">Title Not Found</h1>
        <p className="mt-5 text-base leading-7 text-slate-300">
          This movie or series is not available in the published catalog.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-[#ffd39b]"
        >
          Return Home
        </Link>
      </div>
    </PublicLayout>
  );
}
