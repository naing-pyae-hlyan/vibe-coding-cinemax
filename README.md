# CineMax

Ad-free movie and series website with an admin dashboard, inspired by HomieTV's catalog layout.

## What is included

- Public website with hero banner, movie/series listings, and a watch/details page
- Admin login and dashboard for create, update, publish, and delete flows
- File-based CMS using `data/titles.json`, so you can run it without a database
- Metadata lookup endpoint that fills movie information from OMDb, which provides IMDb-linked data
- Stream, trailer, and download URL fields for content that already exists on your server or CDN

## Why OMDb instead of direct IMDb scraping

IMDb does not provide a simple public write-friendly API for this use case. The practical approach is:

- Upload your movie file to your own server, CDN, or object storage
- Paste the video URL into the admin dashboard
- Type the movie name and click `Fetch IMDb Info`
- The app calls OMDb with your `OMDB_API_KEY` and prefills title, year, plot, cast, genres, rating, and IMDb ID

This gives you an IMDb-style metadata flow without scraping IMDb pages directly.

## Environment

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Set:

- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`
- `ADMIN_SECRET`
- `OMDB_API_KEY`

## Local development

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Default data model

Content is stored in [data/titles.json](/Users/nph/Development/Projects/Freelance Projects/cinemax/data/titles.json). Each entry supports:

- `movie` or `series`
- publish status
- poster/backdrop URLs
- trailer URL
- stream URL
- download URL
- IMDb ID and rating
- season/episode counts for series

## Suggested production upgrade path

- Move JSON storage to PostgreSQL or Supabase
- Store media files in S3, Cloudflare R2, or Bunny Storage
- Add role-based auth and hashed passwords
- Add episode-level modeling for series
- Add search and filters if the catalog grows
