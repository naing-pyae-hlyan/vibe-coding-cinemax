import { MetadataLookup } from "@/lib/types";

type OmdbResponse = {
  Response: "True" | "False";
  Title?: string;
  Year?: string;
  Rated?: string;
  Runtime?: string;
  Genre?: string;
  Director?: string;
  Actors?: string;
  Plot?: string;
  Language?: string;
  Country?: string;
  Poster?: string;
  imdbID?: string;
  imdbRating?: string;
  Error?: string;
};

export async function fetchMetadataByTitle(title: string): Promise<MetadataLookup> {
  const apiKey = process.env.OMDB_API_KEY;

  if (!apiKey) {
    throw new Error("OMDB_API_KEY is missing. Add it in .env.local before using metadata lookup.");
  }

  const url = new URL("https://www.omdbapi.com/");
  url.searchParams.set("apikey", apiKey);
  url.searchParams.set("t", title.trim());
  url.searchParams.set("plot", "full");

  const response = await fetch(url, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Failed to contact OMDb.");
  }

  const payload = (await response.json()) as OmdbResponse;

  if (payload.Response !== "True") {
    throw new Error(payload.Error ?? "Movie not found.");
  }

  return {
    sourceLabel: "OMDb (IMDb linked)",
    title: payload.Title ?? title.trim(),
    originalTitle: payload.Title ?? title.trim(),
    year: Number(payload.Year?.slice(0, 4)) || new Date().getFullYear(),
    runtime: payload.Runtime ?? "",
    rating: payload.Rated ?? "",
    imdbRating: payload.imdbRating ?? "",
    imdbId: payload.imdbID ?? "",
    synopsis: payload.Plot ?? "",
    genresText: payload.Genre ?? "",
    language: payload.Language ?? "",
    country: payload.Country ?? "",
    castText: payload.Actors ?? "",
    director: payload.Director ?? "",
    posterUrl: payload.Poster && payload.Poster !== "N/A" ? payload.Poster : "",
    backdropUrl: payload.Poster && payload.Poster !== "N/A" ? payload.Poster : ""
  };
}
