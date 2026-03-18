import { ContentGrid } from "@/components/content-grid";
import { PublicLayout } from "@/components/public-layout";
import { getPublishedTitles } from "@/lib/content-store";

export default async function SeriesPage() {
  const items = (await getPublishedTitles()).filter((item) => item.kind === "series");

  return (
    <PublicLayout compact>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-teal">Series Library</p>
          <h1 className="headline-font mt-3 text-6xl text-white">TV Shows & Series</h1>
          <p className="mt-5 text-base leading-7 text-slate-300">
            Episodic content can be managed together with movies, including season and episode
            counts.
          </p>
        </div>
      </section>
      <ContentGrid title="Series Picks" description={`${items.length} published titles`} items={items} />
    </PublicLayout>
  );
}
