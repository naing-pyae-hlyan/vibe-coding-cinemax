"use client";

import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { ContentFormValues, MetadataLookup } from "@/lib/types";

type TitleFormProps = {
  initialValues: ContentFormValues;
  itemId?: string;
};

type InputEvent =
  | ChangeEvent<HTMLInputElement>
  | ChangeEvent<HTMLTextAreaElement>
  | ChangeEvent<HTMLSelectElement>;

const textAreaClassName = "input-base min-h-[160px] resize-y";

function buildDefaultTagline(title: string) {
  return title ? `${title} is ready for your ad-free catalog.` : "";
}

function Field({
  label,
  children
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label>
      <span className="label-text">{label}</span>
      {children}
    </label>
  );
}

export function TitleForm({ initialValues, itemId }: TitleFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<ContentFormValues>(initialValues);
  const [lookupState, setLookupState] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const isSeries = values.kind === "series";

  function updateField<K extends keyof ContentFormValues>(field: K, value: ContentFormValues[K]) {
    setValues((current) => ({
      ...current,
      [field]: value
    }));
  }

  function handleTextChange(event: InputEvent) {
    const { name, value } = event.target;

    if (name === "year") {
      updateField("year", Number(value) || new Date().getFullYear());
      return;
    }

    if (name === "seasonCount" || name === "episodeCount") {
      if (name === "seasonCount") {
        updateField("seasonCount", value === "" ? "" : Number(value));
      } else {
        updateField("episodeCount", value === "" ? "" : Number(value));
      }
      return;
    }

    updateField(name as keyof ContentFormValues, value as never);
  }

  function handleCheckboxChange(event: ChangeEvent<HTMLInputElement>) {
    updateField(event.target.name as keyof ContentFormValues, event.target.checked as never);
  }

  async function handleLookup() {
    const title = values.title.trim();

    if (!title) {
      setLookupState("");
      setError("Type a movie or series title before lookup.");
      return;
    }

    setIsLookingUp(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(`/api/metadata?title=${encodeURIComponent(title)}`);
      const payload = (await response.json()) as MetadataLookup | { error?: string };

      if (!response.ok || !("sourceLabel" in payload)) {
        throw new Error("error" in payload ? payload.error : "Metadata lookup failed.");
      }

      setValues((current) => ({
        ...current,
        title: payload.title || current.title,
        originalTitle: payload.originalTitle || current.originalTitle,
        year: payload.year || current.year,
        runtime: payload.runtime || current.runtime,
        rating: payload.rating || current.rating,
        imdbRating: payload.imdbRating || current.imdbRating,
        imdbId: payload.imdbId || current.imdbId,
        synopsis: payload.synopsis || current.synopsis,
        genresText: payload.genresText || current.genresText,
        language: payload.language || current.language,
        country: payload.country || current.country,
        castText: payload.castText || current.castText,
        director: payload.director || current.director,
        posterUrl: payload.posterUrl || current.posterUrl,
        backdropUrl: payload.backdropUrl || current.backdropUrl || payload.posterUrl,
        heroTagline: current.heroTagline || buildDefaultTagline(payload.title || current.title)
      }));
      setLookupState(`Metadata loaded from ${payload.sourceLabel}.`);
    } catch (lookupError) {
      setLookupState("");
      setError(lookupError instanceof Error ? lookupError.message : "Metadata lookup failed.");
    } finally {
      setIsLookingUp(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setError("");
    setSuccess("");

    try {
      const endpoint = itemId ? `/api/admin/titles/${itemId}` : "/api/admin/titles";
      const method = itemId ? "PUT" : "POST";
      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(values)
      });

      const payload = (await response.json()) as { error?: string; item?: { id: string } };

      if (!response.ok || !payload.item) {
        throw new Error(payload.error ?? "Unable to save this title.");
      }

      const destination = `/admin/titles/${payload.item.id}`;
      setSuccess(itemId ? "Title updated successfully." : "Title created successfully.");

      if (!itemId) {
        router.push(destination);
      } else {
        router.refresh();
      }
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Save failed.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete() {
    if (!itemId) {
      return;
    }

    const confirmed = window.confirm("Delete this title from the dashboard?");

    if (!confirmed) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      const response = await fetch(`/api/admin/titles/${itemId}`, {
        method: "DELETE"
      });

      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "Delete failed.");
      }

      router.push("/admin");
      router.refresh();
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Delete failed.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8">
      <section className="surface-card rounded-[2rem] p-6 sm:p-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-teal">Metadata Assist</p>
            <h2 className="headline-font mt-2 text-4xl text-white">Title Information</h2>
          </div>
          <button
            type="button"
            onClick={handleLookup}
            disabled={isLookingUp}
            className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink transition hover:bg-[#ffd39b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLookingUp ? "Looking up..." : "Fetch IMDb Info"}
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Title">
            <input
              name="title"
              value={values.title}
              onChange={handleTextChange}
              className="input-base"
              placeholder="Dune: Part Two"
            />
          </Field>
          <Field label="Original Title">
            <input
              name="originalTitle"
              value={values.originalTitle}
              onChange={handleTextChange}
              className="input-base"
              placeholder="Original title"
            />
          </Field>
          <Field label="Type">
            <select name="kind" value={values.kind} onChange={handleTextChange} className="input-base">
              <option value="movie">Movie</option>
              <option value="series">Series</option>
            </select>
          </Field>
          <Field label="Year">
            <input
              name="year"
              type="number"
              value={values.year}
              onChange={handleTextChange}
              className="input-base"
            />
          </Field>
          <Field label="Runtime">
            <input
              name="runtime"
              value={values.runtime}
              onChange={handleTextChange}
              className="input-base"
              placeholder="120 min"
            />
          </Field>
          <Field label="Age Rating">
            <input
              name="rating"
              value={values.rating}
              onChange={handleTextChange}
              className="input-base"
              placeholder="PG-13"
            />
          </Field>
          <Field label="IMDb Rating">
            <input
              name="imdbRating"
              value={values.imdbRating}
              onChange={handleTextChange}
              className="input-base"
              placeholder="8.4"
            />
          </Field>
          <Field label="IMDb ID">
            <input
              name="imdbId"
              value={values.imdbId}
              onChange={handleTextChange}
              className="input-base"
              placeholder="tt1234567"
            />
          </Field>
        </div>

        <div className="mt-5">
          <Field label="Synopsis">
            <textarea
              name="synopsis"
              value={values.synopsis}
              onChange={handleTextChange}
              className={textAreaClassName}
              placeholder="Full movie description"
            />
          </Field>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field label="Genres">
            <input
              name="genresText"
              value={values.genresText}
              onChange={handleTextChange}
              className="input-base"
              placeholder="Action, Sci-Fi, Thriller"
            />
          </Field>
          <Field label="Cast">
            <input
              name="castText"
              value={values.castText}
              onChange={handleTextChange}
              className="input-base"
              placeholder="Actor 1, Actor 2"
            />
          </Field>
          <Field label="Director">
            <input
              name="director"
              value={values.director}
              onChange={handleTextChange}
              className="input-base"
              placeholder="Director name"
            />
          </Field>
          <Field label="Language">
            <input
              name="language"
              value={values.language}
              onChange={handleTextChange}
              className="input-base"
              placeholder="English"
            />
          </Field>
          <Field label="Country">
            <input
              name="country"
              value={values.country}
              onChange={handleTextChange}
              className="input-base"
              placeholder="USA"
            />
          </Field>
          <Field label="Hero Tagline">
            <input
              name="heroTagline"
              value={values.heroTagline}
              onChange={handleTextChange}
              className="input-base"
              placeholder="Short hero copy"
            />
          </Field>
        </div>

        {lookupState ? <p className="mt-4 text-sm text-teal">{lookupState}</p> : null}
      </section>

      <section className="surface-card rounded-[2rem] p-6 sm:p-8">
        <p className="text-xs uppercase tracking-[0.3em] text-teal">Streaming Setup</p>
        <h2 className="headline-font mt-2 text-4xl text-white">Assets & Delivery</h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Field label="Poster URL">
            <input
              name="posterUrl"
              value={values.posterUrl}
              onChange={handleTextChange}
              className="input-base"
              placeholder="https://..."
            />
          </Field>
          <Field label="Backdrop URL">
            <input
              name="backdropUrl"
              value={values.backdropUrl}
              onChange={handleTextChange}
              className="input-base"
              placeholder="https://..."
            />
          </Field>
          <Field label="Trailer URL">
            <input
              name="trailerUrl"
              value={values.trailerUrl}
              onChange={handleTextChange}
              className="input-base"
              placeholder="YouTube embed or watch URL"
            />
          </Field>
          <Field label="Stream URL">
            <input
              name="streamUrl"
              value={values.streamUrl}
              onChange={handleTextChange}
              className="input-base"
              placeholder="MP4 or HLS URL from your server"
            />
          </Field>
          <Field label="Download URL">
            <input
              name="downloadUrl"
              value={values.downloadUrl}
              onChange={handleTextChange}
              className="input-base"
              placeholder="Optional download link"
            />
          </Field>
          <Field label="Publish Status">
            <select name="status" value={values.status} onChange={handleTextChange} className="input-base">
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </Field>
          {isSeries ? (
            <>
              <Field label="Season Count">
                <input
                  name="seasonCount"
                  type="number"
                  value={values.seasonCount}
                  onChange={handleTextChange}
                  className="input-base"
                />
              </Field>
              <Field label="Episode Count">
                <input
                  name="episodeCount"
                  type="number"
                  value={values.episodeCount}
                  onChange={handleTextChange}
                  className="input-base"
                />
              </Field>
            </>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-200">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="featured"
              checked={values.featured}
              onChange={handleCheckboxChange}
              className="h-4 w-4 rounded border-white/10 bg-transparent"
            />
            Featured hero
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="trending"
              checked={values.trending}
              onChange={handleCheckboxChange}
              className="h-4 w-4 rounded border-white/10 bg-transparent"
            />
            Trending list
          </label>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              name="latest"
              checked={values.latest}
              onChange={handleCheckboxChange}
              className="h-4 w-4 rounded border-white/10 bg-transparent"
            />
            Latest section
          </label>
        </div>
      </section>

      {error ? <p className="rounded-2xl border border-crimson/30 bg-crimson/10 px-4 py-3 text-sm text-red-200">{error}</p> : null}
      {success ? <p className="rounded-2xl border border-teal/30 bg-teal/10 px-4 py-3 text-sm text-teal">{success}</p> : null}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={isSaving}
          className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-[#ffd39b] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "Saving..." : itemId ? "Update Title" : "Create Title"}
        </button>
        {itemId ? (
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-full border border-crimson/30 bg-crimson/10 px-6 py-3 text-sm font-semibold text-red-200 transition hover:border-crimson/60"
          >
            Delete Title
          </button>
        ) : null}
      </div>
    </form>
  );
}
