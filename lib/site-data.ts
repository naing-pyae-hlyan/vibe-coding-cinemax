import { getPublishedTitles } from "@/lib/content-store";

const HOMEPAGE_SECTION_LIMIT = 12;

export async function getHomepageCollections() {
  const items = await getPublishedTitles();
  const featured = items.find((item) => item.featured) ?? items[0];

  return {
    featured,
    trendingMovies: items
      .filter((item) => item.kind === "movie" && item.trending)
      .slice(0, HOMEPAGE_SECTION_LIMIT),
    trendingSeries: items
      .filter((item) => item.kind === "series" && item.trending)
      .slice(0, HOMEPAGE_SECTION_LIMIT),
    latestReleases: items.filter((item) => item.latest).slice(0, HOMEPAGE_SECTION_LIMIT),
    popularGenres: Array.from(new Set(items.flatMap((item) => item.genres))).slice(0, 8)
  };
}
