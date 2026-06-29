# Reading Tracker

A single-page reading tracker built with **React + Vite + TypeScript + Tailwind CSS**
for CSCI 39548 (Practical Web Development), Assignment 3.

Search for books from the [Open Library](https://openlibrary.org) API, add them to
your library, move them through reading stages (To Read → Reading → Finished),
rate finished books, filter and sort the list, and see live reading stats. Your
library and theme preference are saved to `localStorage` and survive a page refresh.

## Features

- **Search** books via the Open Library search API (with loading and error states)
- **Add** books to your library (duplicates are detected and ignored)
- **Status pipeline** — move a book forward/back through To Read / Reading / Finished
- **Delete** a book
- **Rate** finished books on a 1–5 star scale
- **Filter** by status and **sort** by title, author, or date added (asc/desc)
- **Stats bar** with live counts and the average rating of finished books
- **Dark mode** toggle (class-based), remembered across reloads
- **Responsive** layout that reflows from one column on phones to three on desktop
- **Persistence** via `localStorage`, with safe fallback if data is missing/corrupt

## Tech

- React 19 + TypeScript (`.tsx`)
- Vite (build tool / dev server)
- Tailwind CSS v4 (via the official Vite plugin)
- Open Library API (no key required)

## Running locally

```bash
npm install
npm run dev
```

Then open the printed local URL (default http://localhost:5173).

## Project structure

```
src/
  App.tsx              # owns library/theme/filter/sort state; composes the UI
  types.ts             # shared TypeScript types
  api.ts               # Open Library search + cover URL helpers
  storage.ts           # localStorage load/save helpers
  libraryReducer.ts    # all library mutations (add/delete/advance/regress/rate)
  components/
    SearchBar.tsx      # search input, results, loading/error, add
    BookCard.tsx       # one library book: status controls, delete, rating
    StatsBar.tsx       # derived counts + average rating
    Controls.tsx       # filter buttons + sort controls
    ThemeToggle.tsx    # dark-mode toggle button
```
