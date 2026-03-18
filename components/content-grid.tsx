import { ContentItem } from "@/lib/types";

import { ContentCard } from "@/components/content-card";

export function ContentGrid({
  title,
  description,
  items
}: {
  title: string;
  description: string;
  items: ContentItem[];
}) {
  if (!items.length) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-teal">{description}</p>
          <h2 className="headline-font mt-3 text-4xl text-white sm:text-5xl">{title}</h2>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <ContentCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
