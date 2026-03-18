import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

import { ContentFormValues, ContentItem } from "@/lib/types";

const DATA_PATH = path.join(process.cwd(), "data", "titles.json");

const sortByUpdated = (items: ContentItem[]) =>
  items.sort((left, right) => {
    return new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime();
  });

function ensureUniqueSlug(slug: string, items: ContentItem[], currentId: string) {
  const baseSlug = slug || currentId;
  let candidate = baseSlug;
  let counter = 2;

  while (items.some((item) => item.slug === candidate && item.id !== currentId)) {
    candidate = `${baseSlug}-${counter}`;
    counter += 1;
  }

  return candidate;
}

export async function getAllTitles(): Promise<ContentItem[]> {
  try {
    const raw = await readFile(DATA_PATH, "utf8");
    const parsed = JSON.parse(raw) as ContentItem[];
    return sortByUpdated(parsed);
  } catch {
    return [];
  }
}

export async function getPublishedTitles(): Promise<ContentItem[]> {
  const items = await getAllTitles();
  return items.filter((item) => item.status === "published");
}

export async function getTitleBySlug(slug: string): Promise<ContentItem | undefined> {
  const items = await getPublishedTitles();
  return items.find((item) => item.slug === slug);
}

export async function getTitleById(id: string): Promise<ContentItem | undefined> {
  const items = await getAllTitles();
  return items.find((item) => item.id === id);
}

export function buildSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function splitCommaSeparated(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function toFormValues(item?: ContentItem): ContentFormValues {
  return {
    title: item?.title ?? "",
    originalTitle: item?.originalTitle ?? "",
    kind: item?.kind ?? "movie",
    year: item?.year ?? new Date().getFullYear(),
    runtime: item?.runtime ?? "",
    rating: item?.rating ?? "",
    imdbRating: item?.imdbRating ?? "",
    imdbId: item?.imdbId ?? "",
    synopsis: item?.synopsis ?? "",
    genresText: item?.genres.join(", ") ?? "",
    language: item?.language ?? "",
    country: item?.country ?? "",
    castText: item?.cast.join(", ") ?? "",
    director: item?.director ?? "",
    featured: item?.featured ?? false,
    trending: item?.trending ?? false,
    latest: item?.latest ?? false,
    heroTagline: item?.heroTagline ?? "",
    posterUrl: item?.posterUrl ?? "",
    backdropUrl: item?.backdropUrl ?? "",
    trailerUrl: item?.trailerUrl ?? "",
    streamUrl: item?.streamUrl ?? "",
    downloadUrl: item?.downloadUrl ?? "",
    status: item?.status ?? "draft",
    seasonCount: item?.seasonCount ?? "",
    episodeCount: item?.episodeCount ?? ""
  };
}

function normalizeUrl(value: string) {
  return value.trim();
}

function normalizeOptionalText(value: string) {
  return value.trim() || undefined;
}

function normalizeOptionalNumber(value: number | "") {
  return value === "" ? undefined : Number(value);
}

export function normalizeFormValues(values: ContentFormValues, existing?: ContentItem): ContentItem {
  const now = new Date().toISOString();
  const title = values.title.trim();
  const fallbackSlug = buildSlug(title);
  const baseId = existing?.id ?? crypto.randomUUID();
  const genres = splitCommaSeparated(values.genresText);
  const cast = splitCommaSeparated(values.castText);

  return {
    id: baseId,
    slug: fallbackSlug || existing?.slug || baseId,
    title,
    originalTitle: normalizeOptionalText(values.originalTitle),
    kind: values.kind,
    year: Number(values.year),
    runtime: values.runtime.trim(),
    rating: values.rating.trim(),
    imdbRating: normalizeOptionalText(values.imdbRating),
    imdbId: normalizeOptionalText(values.imdbId),
    synopsis: values.synopsis.trim(),
    genres,
    language: values.language.trim(),
    country: values.country.trim(),
    cast,
    director: values.director.trim(),
    featured: values.featured,
    trending: values.trending,
    latest: values.latest,
    heroTagline: values.heroTagline.trim(),
    posterUrl: normalizeUrl(values.posterUrl),
    backdropUrl: normalizeUrl(values.backdropUrl),
    trailerUrl: normalizeOptionalText(values.trailerUrl),
    streamUrl: normalizeOptionalText(values.streamUrl),
    downloadUrl: normalizeOptionalText(values.downloadUrl),
    status: values.status,
    seasonCount: normalizeOptionalNumber(values.seasonCount),
    episodeCount: normalizeOptionalNumber(values.episodeCount),
    createdAt: existing?.createdAt ?? now,
    updatedAt: now
  };
}

export async function saveTitle(item: ContentItem) {
  const items = await getAllTitles();
  const nextItem = {
    ...item,
    slug: ensureUniqueSlug(item.slug, items, item.id)
  };
  const nextItems = items.some((entry) => entry.id === item.id)
    ? items.map((entry) => (entry.id === item.id ? nextItem : entry))
    : [nextItem, ...items];

  await mkdir(path.dirname(DATA_PATH), { recursive: true });
  await writeFile(DATA_PATH, JSON.stringify(sortByUpdated(nextItems), null, 2));
}

export async function deleteTitle(id: string) {
  const items = await getAllTitles();
  const nextItems = items.filter((item) => item.id !== id);
  await mkdir(path.dirname(DATA_PATH), { recursive: true });
  await writeFile(DATA_PATH, JSON.stringify(sortByUpdated(nextItems), null, 2));
}

export async function getDashboardStats() {
  const items = await getAllTitles();
  return {
    total: items.length,
    movies: items.filter((item) => item.kind === "movie").length,
    series: items.filter((item) => item.kind === "series").length,
    published: items.filter((item) => item.status === "published").length,
    drafts: items.filter((item) => item.status === "draft").length
  };
}
