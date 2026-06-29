# Reading Tracker
A single-page reading tracker for individual use.

Search for books from the Open Library(https://openlibrary.org) API, add them to your library, and move your tracked book through the different reading states. (read, reading, want to read.)

Rate finished books, filter and sort the list, and see live reading stats. 
Your library and theme preference are saved to local storage and survive a page refresh.

## Features

- Search - books via the Open Library search API (with loading and error states)
- States — move a book forward/back through To Read / Reading / Finished
- Rate - finished books on a 1–5 star scale
- Filter - by status and **sort** by title, author, or date added (asc/desc)
- Dark mode - toggle (class-based), remembered across reloads
- Persistence -via localstorage with safe fallback if data is missing/corrupt

Stack:
- React 19 + TypeScript 
- Vite (build tool / dev server)
- Tailwind CSS v4 (via the official Vite plugin)
- Open Library API (no key required)

To run locally:
```bash
npm install
npm run dev
```
Then open the printed local URL (default http://localhost:5173).

