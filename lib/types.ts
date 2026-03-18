export type ContentKind = "movie" | "series";
export type ContentStatus = "published" | "draft";

export type ContentItem = {
  id: string;
  slug: string;
  title: string;
  originalTitle?: string;
  kind: ContentKind;
  year: number;
  runtime: string;
  rating: string;
  imdbRating?: string;
  imdbId?: string;
  synopsis: string;
  genres: string[];
  language: string;
  country: string;
  cast: string[];
  director: string;
  featured: boolean;
  trending: boolean;
  latest: boolean;
  heroTagline: string;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl?: string;
  streamUrl?: string;
  downloadUrl?: string;
  status: ContentStatus;
  seasonCount?: number;
  episodeCount?: number;
  createdAt: string;
  updatedAt: string;
};

export type ContentFormValues = {
  title: string;
  originalTitle: string;
  kind: ContentKind;
  year: number;
  runtime: string;
  rating: string;
  imdbRating: string;
  imdbId: string;
  synopsis: string;
  genresText: string;
  language: string;
  country: string;
  castText: string;
  director: string;
  featured: boolean;
  trending: boolean;
  latest: boolean;
  heroTagline: string;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  streamUrl: string;
  downloadUrl: string;
  status: ContentStatus;
  seasonCount: number | "";
  episodeCount: number | "";
};

export type MetadataLookup = Pick<
  ContentFormValues,
  | "title"
  | "originalTitle"
  | "year"
  | "runtime"
  | "rating"
  | "imdbRating"
  | "imdbId"
  | "synopsis"
  | "genresText"
  | "language"
  | "country"
  | "castText"
  | "director"
  | "posterUrl"
  | "backdropUrl"
> & {
  sourceLabel: string;
};
