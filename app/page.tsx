import { ContentGrid } from "@/components/content-grid";
import { HeroSection } from "@/components/hero-section";
import { PublicLayout } from "@/components/public-layout";
import { getHomepageCollections } from "@/lib/site-data";

export default async function HomePage() {
  const { featured, trendingMovies, trendingSeries, latestReleases, popularGenres } =
    await getHomepageCollections();

  return (
    <PublicLayout>
      <HeroSection item={featured} />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="surface-card grid gap-8 rounded-[2rem] p-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-teal">Why This Build</p>
            <h2 className="headline-font mt-3 text-5xl text-white">Free, fast, and ad-free.</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              This version keeps the movie portal feel of HomieTV without banner ads. Every title
              is managed from the admin dashboard, and metadata can be prefilled from IMDb-linked
              providers after you type the movie name.
            </p>
          </div>

          <div className="grid gap-3">
            {popularGenres.map((genre) => (
              <div
                key={genre}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
              >
                {genre}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContentGrid title="Trending Movies" description="Most watched now" items={trendingMovies} />
      <ContentGrid title="Trending Series" description="Binge picks" items={trendingSeries} />
      <ContentGrid title="Latest Drops" description="Freshly added" items={latestReleases} />
    </PublicLayout>
  );
}
