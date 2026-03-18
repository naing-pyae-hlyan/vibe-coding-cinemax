import Link from "next/link";

import { ContentItem } from "@/lib/types";

export function ContentCard({ item }: { item: ContentItem }) {
  return (
    <Link
      href={`/watch/${item.slug}`}
      className="group overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-gold/40 hover:bg-white/[0.08]"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={item.posterUrl}
          alt={item.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-4">
          <div className="flex flex-wrap gap-2">
            <span className="pill border-gold/30 bg-gold/10 text-gold">{item.kind}</span>
            {item.imdbRating ? (
              <span className="pill border-white/15 bg-black/30 text-white">
                IMDb {item.imdbRating}
              </span>
            ) : null}
          </div>
        </div>
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="line-clamp-1 text-lg font-semibold text-white">{item.title}</h3>
          <span className="text-sm text-slate-400">{item.year}</span>
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-slate-300">{item.synopsis}</p>
      </div>
    </Link>
  );
}
