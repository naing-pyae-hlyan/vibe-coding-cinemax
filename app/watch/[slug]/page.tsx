import Link from "next/link";
import { notFound } from "next/navigation";

import { PublicLayout } from "@/components/public-layout";
import { VideoPlayer } from "@/components/video-player";
import { getTitleBySlug } from "@/lib/content-store";

export default async function WatchPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getTitleBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <PublicLayout compact>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img src={item.backdropUrl} alt={item.title} className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040814]/40 via-[#040814]/80 to-[#040814]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-slate-300">
            <Link href="/" className="hover:text-gold">
              Home
            </Link>
            <span>/</span>
            <Link href={`/${item.kind === "movie" ? "movies" : "series"}`} className="hover:text-gold">
              {item.kind === "movie" ? "Movies" : "Series"}
            </Link>
            <span>/</span>
            <span>{item.title}</span>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="pill border-gold/35 bg-gold/10 text-gold">Now Playing</span>
              <h1 className="headline-font mt-5 text-6xl text-white sm:text-7xl">{item.title}</h1>
              <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-300">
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
              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300">{item.synopsis}</p>
            </div>

            <div className="surface-card rounded-[2rem] p-6">
              <img src={item.posterUrl} alt={item.title} className="aspect-[3/4] w-full rounded-[1.4rem] object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <VideoPlayer title={item.title} streamUrl={item.streamUrl} trailerUrl={item.trailerUrl} />
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div className="surface-card rounded-[2rem] p-8">
          <h2 className="headline-font text-4xl text-white">Details</h2>
          <div className="mt-6 grid gap-4 text-sm text-slate-300">
            <div>
              <div className="text-slate-500">Genres</div>
              <div className="mt-1 text-white">{item.genres.join(", ")}</div>
            </div>
            <div>
              <div className="text-slate-500">Director</div>
              <div className="mt-1 text-white">{item.director}</div>
            </div>
            <div>
              <div className="text-slate-500">Cast</div>
              <div className="mt-1 text-white">{item.cast.join(", ")}</div>
            </div>
            <div>
              <div className="text-slate-500">Language</div>
              <div className="mt-1 text-white">{item.language}</div>
            </div>
            <div>
              <div className="text-slate-500">Country</div>
              <div className="mt-1 text-white">{item.country}</div>
            </div>
            {item.kind === "series" ? (
              <div>
                <div className="text-slate-500">Episodes</div>
                <div className="mt-1 text-white">
                  Season {item.seasonCount ?? "-"} • Episode {item.episodeCount ?? "-"}
                </div>
              </div>
            ) : null}
            {item.imdbId ? (
              <div>
                <div className="text-slate-500">IMDb</div>
                <a
                  href={`https://www.imdb.com/title/${item.imdbId}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-gold"
                >
                  Open IMDb Page
                </a>
              </div>
            ) : null}
          </div>
        </div>

        <div className="surface-card rounded-[2rem] p-8">
          <h2 className="headline-font text-4xl text-white">Source Links</h2>
          <div className="mt-6 grid gap-4">
            {item.streamUrl ? (
              <a
                href={item.streamUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-gold/30 bg-gold/10 px-5 py-4 text-sm font-medium text-gold"
              >
                Open Stream URL
              </a>
            ) : null}
            {item.downloadUrl ? (
              <a
                href={item.downloadUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-medium text-white"
              >
                Open Download Link
              </a>
            ) : null}
            {item.trailerUrl ? (
              <a
                href={item.trailerUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-medium text-white"
              >
                Open Trailer
              </a>
            ) : null}
            {!item.streamUrl && !item.downloadUrl && !item.trailerUrl ? (
              <div className="rounded-2xl border border-dashed border-white/10 px-5 py-8 text-sm text-slate-400">
                No streaming sources have been added for this title yet.
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
