import { ContentGrid } from "@/components/content-grid";
import { PublicLayout } from "@/components/public-layout";
import { getPublishedTitles } from "@/lib/content-store";

export default async function MoviesPage() {
  const items = (await getPublishedTitles()).filter((item) => item.kind === "movie");

  return (
    <PublicLayout compact>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-teal">Movie Catalog</p>
          <h1 className="headline-font mt-3 text-6xl text-white">All Movies</h1>
          <p className="mt-5 text-base leading-7 text-slate-300">
            Curated movie listings without banner ads. Add or update titles from the admin panel.
          </p>
        </div>
      </section>
      <ContentGrid title="Now Streaming" description={`${items.length} published titles`} items={items} />
    </PublicLayout>
  );
}
