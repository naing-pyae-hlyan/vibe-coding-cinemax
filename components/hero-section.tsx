import Link from "next/link";

import { ContentItem } from "@/lib/types";

export function HeroSection({ item }: { item?: ContentItem }) {
  if (!item) {
    return null;
  }

  return (
    <section className="grid-sheen relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0">
        <img src={item.backdropUrl} alt={item.title} className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040814] via-[#08111f]/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040814] via-transparent to-[#040814]/30" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <span className="pill border-gold/35 bg-gold/10 text-gold">Featured Tonight</span>
          <h1 className="headline-font mt-6 text-6xl leading-none text-white sm:text-7xl lg:text-8xl">
            {item.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">{item.heroTagline}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
            <span>{item.year}</span>
            <span>•</span>
            <span>{item.runtime}</span>
            <span>•</span>
            <span>{item.rating}</span>
            {item.imdbRating ? (
              <>
                <span>•</span>
                <span>IMDb {item.imdbRating}</span>
              </>
            ) : null}
          </div>
          <p className="mt-8 max-w-2xl text-base leading-7 text-slate-300">{item.synopsis}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={`/watch/${item.slug}`}
              className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-[#ffd39b]"
            >
              Watch Now
            </Link>
            <Link
              href={`/${item.kind === "movie" ? "movies" : "series"}`}
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-gold/50 hover:text-gold"
            >
              Browse {item.kind === "movie" ? "Movies" : "Series"}
            </Link>
          </div>
        </div>

        <div className="surface-card ml-auto max-w-sm overflow-hidden rounded-[2rem] shadow-halo">
          <img src={item.posterUrl} alt={item.title} className="aspect-[3/4] w-full object-cover" />
          <div className="space-y-4 p-6">
            <div className="flex flex-wrap gap-2">
              {item.genres.slice(0, 3).map((genre) => (
                <span key={genre} className="pill border-white/10 bg-white/5 text-slate-100">
                  {genre}
                </span>
              ))}
            </div>
            <div className="grid gap-3 text-sm text-slate-300">
              <div>
                <span className="text-slate-500">Director</span>
                <div className="mt-1 text-white">{item.director}</div>
              </div>
              <div>
                <span className="text-slate-500">Cast</span>
                <div className="mt-1 text-white">{item.cast.slice(0, 3).join(", ")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
