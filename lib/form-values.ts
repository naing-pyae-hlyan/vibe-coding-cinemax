import { ContentFormValues, ContentKind, ContentStatus } from "@/lib/types";

function asRecord(payload: unknown) {
  return typeof payload === "object" && payload !== null ? (payload as Record<string, unknown>) : {};
}

function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function asBoolean(value: unknown) {
  return value === true || value === "true" || value === "on";
}

function asKind(value: unknown): ContentKind {
  return value === "series" ? "series" : "movie";
}

function asStatus(value: unknown): ContentStatus {
  return value === "published" ? "published" : "draft";
}

function asNumber(value: unknown, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function asOptionalNumber(value: unknown): number | "" {
  if (value === "" || value === null || value === undefined) {
    return "";
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : "";
}

export function coerceFormValues(payload: unknown): ContentFormValues {
  const input = asRecord(payload);
  return {
    title: asString(input.title),
    originalTitle: asString(input.originalTitle),
    kind: asKind(input.kind),
    year: asNumber(input.year, new Date().getFullYear()),
    runtime: asString(input.runtime),
    rating: asString(input.rating),
    imdbRating: asString(input.imdbRating),
    imdbId: asString(input.imdbId),
    synopsis: asString(input.synopsis),
    genresText: asString(input.genresText),
    language: asString(input.language),
    country: asString(input.country),
    castText: asString(input.castText),
    director: asString(input.director),
    featured: asBoolean(input.featured),
    trending: asBoolean(input.trending),
    latest: asBoolean(input.latest),
    heroTagline: asString(input.heroTagline),
    posterUrl: asString(input.posterUrl),
    backdropUrl: asString(input.backdropUrl),
    trailerUrl: asString(input.trailerUrl),
    streamUrl: asString(input.streamUrl),
    downloadUrl: asString(input.downloadUrl),
    status: asStatus(input.status),
    seasonCount: asOptionalNumber(input.seasonCount),
    episodeCount: asOptionalNumber(input.episodeCount)
  };
}

export function validateFormValues(values: ContentFormValues): ContentFormValues {
  const nextValues = {
    ...values,
    backdropUrl: values.backdropUrl.trim() || values.posterUrl.trim()
  };

  if (!nextValues.title.trim()) {
    throw new Error("Title is required.");
  }

  if (!nextValues.synopsis.trim()) {
    throw new Error("Synopsis is required.");
  }

  if (!nextValues.posterUrl.trim()) {
    throw new Error("Poster image URL is required.");
  }

  if (!nextValues.backdropUrl.trim()) {
    throw new Error("Backdrop image URL is required.");
  }

  return nextValues;
}
